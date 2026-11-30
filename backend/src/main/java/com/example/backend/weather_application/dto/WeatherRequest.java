package com.example.backend.weather_application.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record WeatherRequest(
        @NotNull
        Integer id,

        @NotNull
        @Size(max = 100)
        String name,

        @NotNull
        Float cloudCover,

        @NotNull
        Float fcloud
) {
}
