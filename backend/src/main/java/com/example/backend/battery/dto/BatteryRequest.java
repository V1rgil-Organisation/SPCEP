package com.example.backend.battery.dto;

import jakarta.validation.constraints.NotNull;

public record BatteryRequest(

        @NotNull
        Integer installationId,

        @NotNull
        Integer typeId,

        @NotNull
        Boolean operational

) {
}