package com.example.backend.paneltype.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public record PanelTypeRequest(

        @NotBlank
        @Size(max = 100)
        String name,

        @NotNull
        @Positive
        Float power,

        @NotNull
        @DecimalMin("0.00")
        @DecimalMax("100.00")
        BigDecimal efficiency

) {
}