package com.example.backend.weather.dto;

public record WeatherResponse(
        Integer id,
        String name,
        Float cloudCover,
        Float fcloud
) {
}
