package com.example.backend.period.dto;

import java.time.Instant;

public record PeriodResponse(
        Integer id,
        Integer scenarioId,
        Instant dateEnd,
        Integer temperature,
        Integer nbConnections
) {
}
