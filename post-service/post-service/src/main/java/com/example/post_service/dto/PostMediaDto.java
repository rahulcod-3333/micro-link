package com.example.post_service.dto;

import com.example.post_service.MediaType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class PostMediaDto {

    private Long id;

    private String mediaUrl;

    private MediaType mediaType;

    private String format;

    private Integer displayOrder;
}