package com.example.post_service.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.example.post_service.MediaType;
import com.example.post_service.UploadedMedia;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;
import java.util.Objects;

@Service
@RequiredArgsConstructor
@Slf4j
public class MediaService {

    private final Cloudinary cloudinary;

    public UploadedMedia uploadFile(MultipartFile file)
            throws IOException {

        String contentType = file.getContentType();

        String resourceType = contentType.startsWith("video/")
                ? "video"
                : "image";

        Map<?, ?> result = cloudinary.uploader().upload(
                file.getBytes(),
                ObjectUtils.asMap(
                        "resource_type", resourceType,
                        "folder", "social-posts"
                )
        );

        return new UploadedMedia(
                (String) result.get("secure_url"),
                (String) result.get("public_id"),
                resourceType.equals("video")
                        ? MediaType.VIDEO
                        : MediaType.IMAGE,
                (String) result.get("format"),
                ((Number) result.get("bytes")).longValue()
        );
    }

    public void deleteFile(UploadedMedia file) throws IOException {

        if (file == null || file.publicId() == null ||
                file.publicId().isBlank()) {
            return;
        }

        String resourceType = file.mediaType() == MediaType.VIDEO
                ? "video"
                : "image";

        Map<?, ?> result = cloudinary.uploader().destroy(
                file.publicId(),
                ObjectUtils.asMap(
                        "resource_type", resourceType,
                        "invalidate", true
                )
        );

        String status = (String) result.get("result");

        if (!"ok".equals(status) && !"not found".equals(status)) {
            throw new IOException(
                    "Failed to delete Cloudinary file: " + file.publicId()
                            + ", result: " + status
            );
        }

        log.info("Cloudinary file deleted: {}", file.publicId());
    }
}