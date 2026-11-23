package com.example.backend.period.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

import java.time.Instant;

public record PeriodRequest(
        @NotNull
        Instant dateEnd,

        @NotNull
        Integer temperature,

        @NotNull
        @PositiveOrZero
        Integer nbConnections
) {
}
