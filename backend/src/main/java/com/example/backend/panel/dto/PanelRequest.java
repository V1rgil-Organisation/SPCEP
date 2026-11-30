package com.example.backend.panel.dto;

import jakarta.validation.constraints.NotNull;

public record PanelRequest(

        @NotNull
        Integer typeId
) {
}