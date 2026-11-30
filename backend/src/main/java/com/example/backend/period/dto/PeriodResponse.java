package com.example.backend.period.dto;

import java.time.Instant;
import java.util.List;

import com.example.backend.weather_application.dto.WeatherApplicationResponse;

public record PeriodResponse(
        Integer id,
        Integer scenarioId,
        Instant dateEnd,
        Integer temperature,
        Integer nbConnections,
        List<WeatherApplicationResponse> weatherApplications
) {
}
