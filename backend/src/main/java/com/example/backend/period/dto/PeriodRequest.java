package com.example.backend.period.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.Valid;

import java.time.Instant;
import java.util.List;

import com.example.backend.weather_application.dto.WeatherApplicationRequest;

public record PeriodRequest(
        @NotNull
        Instant dateEnd,

        @NotNull
        Integer temperature,

        @NotNull
        @PositiveOrZero
        Integer nbConnections,

        @NotNull
        @Valid
        List<WeatherApplicationRequest> weatherApplications
) {
}
