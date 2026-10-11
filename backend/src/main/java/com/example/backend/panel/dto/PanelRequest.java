package com.example.backend.panel.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record PanelRequest(

        @NotNull
        Integer installationId,

        @NotNull
        Integer typeId,

        @NotNull
        Float angle,

        @NotNull
        @Positive
        Float area,

        @NotNull
        Boolean operational

) {}