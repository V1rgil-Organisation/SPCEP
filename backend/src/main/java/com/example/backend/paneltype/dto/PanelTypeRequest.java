package com.example.backend.paneltype.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record PanelTypeRequest(

        @NotBlank
        @Size(max = 100)
        String name,

        @NotNull
        @Positive
        Float power,

        @NotNull
        Float temperatureCoefficient,

        @NotNull
        @Positive
        Float area
) {
}