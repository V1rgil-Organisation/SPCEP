package com.example.backend.period.dto;

import jakarta.validation.constraints.NotNull;

import java.time.Instant;

public record PeriodRequest(
        @NotNull
        Instant dateEnd,

        @NotNull
        Integer temperature
) {
}
