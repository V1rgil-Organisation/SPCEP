package com.example.backend.installation.dto;

public record InstallationResponse(
        Integer id,
        Integer userId,
        String name,
        String description
) {
}