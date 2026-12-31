package com.example.post_service;

public record UploadedMedia(
        String mediaUrl,
        String publicId,
        MediaType mediaType,
        String format,
        Long fileSize
) {}