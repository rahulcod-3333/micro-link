package com.example.post_service.service;

import com.example.post_service.UploadedMedia;
import com.example.post_service.auth.UserContextHolder;
import com.example.post_service.clients.ConnectionClient;
import com.example.post_service.clients.UserServiceClient;
import com.example.post_service.dto.*;
import com.example.post_service.entity.Post;
import com.example.post_service.entity.PostMedia;
import com.example.post_service.event.PostCreationEvent;
import com.example.post_service.exceptions.BadRequestException;
import com.example.post_service.exceptions.ResourceNotFoundException;
import com.example.post_service.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.modelmapper.ModelMapper;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class PostService {
    private final PostRepository postRepository;
    private final ModelMapper modelMapper;
    private final UserServiceClient userServiceClient;
    private final ConnectionClient connectionClient;
    private final KafkaTemplate<Long , PostCreationEvent> kafkaTemplate;
    private final LikeService likeService;
    private final MediaService mediaService;

    @Transactional
    public PostDto createNewPost(String content, List<MultipartFile> files) {

        Long userId = UserContextHolder.getCurrentUserId();

        List<MultipartFile> safeFiles = files == null ? Collections.emptyList() : files;

        // A post must have either a caption or at least one media file.
        if ((content == null ||
                content.isBlank()) && safeFiles.isEmpty()) {
            throw new BadRequestException(
                    "A post must contain a caption or media."
            );
        }

        for (MultipartFile file : safeFiles) {
            if (file == null || file.isEmpty()) {
                throw new BadRequestException("Empty file is not allowed.");
            }

            String contentType = file.getContentType();

            if (contentType == null ||
                    (!contentType.startsWith("image/") &&
                            !contentType.startsWith("video/"))) {
                throw new BadRequestException(
                        "Only images and videos are allowed."
                );
            }
        }

        List<UploadedMedia> uploadedFiles = new ArrayList<>();

        try {
            for (MultipartFile file : safeFiles) {

                UploadedMedia uploaded = mediaService.uploadFile(file);

                uploadedFiles.add(uploaded);
            }
            Post post = new Post();
            post.setUserId(userId);
            post.setContent(content);
            List<PostMedia> mediaEntities = new ArrayList<>();

            for (int i = 0; i < uploadedFiles.size(); i++) {

                UploadedMedia uploaded = uploadedFiles.get(i);

                PostMedia media = new PostMedia();

                media.setPost(post);
                media.setMediaUrl(uploaded.mediaUrl());
                media.setPublicId(uploaded.publicId());
                media.setMediaType(uploaded.mediaType());
                media.setFormat(uploaded.format());
                media.setFileSize(uploaded.fileSize());
                media.setDisplayOrder(i);

                mediaEntities.add(media);
            }
            post.setMedia(mediaEntities);

            Post savedPost = postRepository.saveAndFlush(post);

            PostCreationEvent event = PostCreationEvent.builder()
                    .creatorId(savedPost.getUserId())
                    .postId(savedPost.getId())
                    .content(savedPost.getContent())
                    .build();

            kafkaTemplate.send(
                    "post-created-topic",
                    savedPost.getId(),
                    event
            );

            return modelMapper.map(savedPost , PostDto.class);

        } catch (Exception ex) {

            cleanupUploadedFiles(uploadedFiles);

            log.error("Failed to create post for user {}", userId, ex);

            if (ex instanceof RuntimeException runtimeException) {
                throw runtimeException;
            }

            throw new RuntimeException("Failed to create post", ex);
        }
    }

    private void cleanupUploadedFiles(List<UploadedMedia> files) {

        for (UploadedMedia file : files) {
            try {
                mediaService.deleteFile(file);
            } catch (Exception cleanupException) {
                log.error(
                        "Failed to cleanup Cloudinary file: {}",
                        file.publicId(),
                        cleanupException
                );
            }
        }
    }

    public PostDto getPostById(Long postId) {
        Post post = postRepository.findById(postId).
                orElseThrow(() -> new ResourceNotFoundException("post with this postId does not exists"));
        return modelMapper.map(post , PostDto.class);
    }

    public List<PostDto> getAllPostsOfUser(Long userId) {
        List<Post> posts = postRepository.findByUserId(userId);

        return posts.stream().map((element)->
                        modelMapper.map(element , PostDto.class))
                .collect(Collectors.toList());
    }

    public List<PostResponseDto> getMyFeeds(){
        Long userId = UserContextHolder.getCurrentUserId();
        if (userId == null) throw new RuntimeException("Missing X-User-Id header");
        List<Long> feedUserIds = new ArrayList<>();
        feedUserIds.add(userId);
        try {
            List<PersonDto> connections = connectionClient.getFirstConnection(userId);
            if(connections != null){
                feedUserIds.addAll(connections.stream().map(PersonDto::getUserId).collect(Collectors.toList()));
            }

        }
        catch (Exception e) {
            log.warn("Could not fetch connections for feed: {}", e.getMessage());
        }
        List<Post> rawPosts = postRepository.findByUserIdInOrderByCreatedAtDesc(feedUserIds);
        return rawPosts.stream().map(post -> {

            String resolvedAuthorName;
            try {
                UserDto author = userServiceClient.getUserById(post.getUserId());
                resolvedAuthorName = author.getName();
            } catch (Exception e) {
                resolvedAuthorName = "User " + post.getUserId();
            }
            PostResponseDto response = modelMapper.map(post, PostResponseDto.class);

            response.setAuthorName(resolvedAuthorName);
            response.setLikeCount(likeService.likeCount(post.getId()));

            return response;

        }).collect(Collectors.toList());
    }
}
