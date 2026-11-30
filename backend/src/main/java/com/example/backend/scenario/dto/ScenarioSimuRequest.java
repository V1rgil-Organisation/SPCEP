package com.example.backend.scenario.dto;

import java.time.Instant;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;

public record ScenarioSimuRequest(

    Instant dateStart,
    Instant dateEnd,

    @PositiveOrZero
    @NotNull
    int idScenario,

    @PositiveOrZero
    @NotNull
    int idInstallation,

    @PositiveOrZero
    @NotNull
    int serverBaseConsumption,

    @PositiveOrZero
    @NotNull
    int consumptionPerPerson,

    @Positive
    @NotNull
    int nbDot
) {}
