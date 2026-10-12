package com.example.backend.battery.dto;

public record BatteryResponse(
        Integer id,
        Integer installationId,
        Integer typeId,
        Boolean operational
) {
}