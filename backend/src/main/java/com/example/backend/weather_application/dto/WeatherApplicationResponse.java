package com.example.backend.weather_application.dto;

public record WeatherApplicationResponse(
        WeatherResponse weather,
        Integer weatherWeight
) {
}
