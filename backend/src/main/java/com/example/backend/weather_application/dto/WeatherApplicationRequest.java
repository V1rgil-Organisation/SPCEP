package com.example.backend.weather_application.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

public record WeatherApplicationRequest(
        @NotNull
        @Valid
        WeatherRequest weather,

        @NotNull
        @PositiveOrZero
        Integer weatherWeight
) {
}
