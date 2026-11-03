package com.example.backend.scenario.dto;

import java.time.Instant;

public record ScenarioResponse(
        Integer id,
        Integer userId,
        String name,
        String description,
        Instant dateStart
) {
}

