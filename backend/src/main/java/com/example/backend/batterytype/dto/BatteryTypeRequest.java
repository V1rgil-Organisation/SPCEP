package com.example.backend.batterytype.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record BatteryTypeRequest(

        @NotBlank
        @Size(max = 100)
        String name,

        @NotNull
        @Positive
        Float capacity,

        @NotNull
        @Positive
        Float maxPowerInput,

        @NotNull
        @DecimalMin(value = "0.0")
        @DecimalMax(value = "1.0")
        Float efficiency

) {}