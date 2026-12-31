package com.example.post_service.controller;

import com.example.post_service.dto.PostCreateReqDto;
import com.example.post_service.dto.PostDto;
import com.example.post_service.dto.PostResponseDto;
import com.example.post_service.service.PostService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;


@RestController
@RequestMapping("/core")
@RequiredArgsConstructor
@Slf4j
public class PostController {
    private final PostService postService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<PostDto> createPost(@RequestPart(value = "content", required = false) String content,
                                              @RequestPart(value = "files", required = false) List<MultipartFile> files
    ) {

        PostDto post = postService.createNewPost(content, files);

        return ResponseEntity.status(HttpStatus.CREATED).body(post);
    }

    @GetMapping("/{postId}")
    public ResponseEntity<PostDto> getPostById(@PathVariable Long postId ){
        log.debug("Retrieving post with id: {}", postId);
        PostDto post = postService.getPostById(postId);
        return ResponseEntity.ok(post);

    }
    @GetMapping("/users/{userId}/allPosts")
    public ResponseEntity<List<PostDto>> getAllPostsOfUser(@PathVariable Long userId) {
        List<PostDto> posts = postService.getAllPostsOfUser(userId);
        return ResponseEntity.ok(posts);
    }

    @GetMapping("/feed")
    public ResponseEntity<List<PostResponseDto>> getFeed() {
        return ResponseEntity.ok(postService.getMyFeeds());
    }


}
