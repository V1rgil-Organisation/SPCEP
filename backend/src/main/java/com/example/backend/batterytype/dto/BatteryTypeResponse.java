package com.example.backend.batterytype.dto;

public record BatteryTypeResponse(
        Integer id,
        Integer userId,
        String name,
        Float capacity,
        Float maxPowerInput,
        Float efficiency
) {
}