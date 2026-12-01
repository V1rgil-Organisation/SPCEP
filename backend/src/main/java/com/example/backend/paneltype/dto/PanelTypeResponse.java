package com.example.backend.paneltype.dto;

public record PanelTypeResponse(
        Integer id,
        Integer userId,
        String name,
        Float power,
        Float temperatureCoefficient,
        Float area
) {
}