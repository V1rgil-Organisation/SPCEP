package com.example.backend.weather_application.dto;

public record WeatherResponse(
        Integer id,
        String name,
        Float cloudCover,
        Float fcloud
) {
}
