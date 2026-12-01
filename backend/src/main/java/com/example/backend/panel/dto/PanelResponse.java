package com.example.backend.panel.dto;

public record PanelResponse(
        Integer id,
        Integer installationId,
        Integer typeId
) {}