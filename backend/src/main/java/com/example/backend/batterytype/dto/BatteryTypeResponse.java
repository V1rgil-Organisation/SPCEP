package com.example.backend.batterytype.dto;

import java.math.BigDecimal;

public record BatteryTypeResponse(
        Integer id,
        Integer userId,
        String name,
        Float capacity,
        Float maxPower,
        Float maxDischarging,
        BigDecimal efficiency
) {
}