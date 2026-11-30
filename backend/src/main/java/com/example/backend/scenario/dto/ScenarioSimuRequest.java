package com.example.backend.scenario.dto;

import java.time.Instant;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record ScenarioSimuRequest(

    Instant dateStart,
    Instant dateEnd,

    @Positive
    @NotNull
    int idScenario,

    @Positive
    @NotNull
    int idInstallation,

    @Positive
    @NotNull
    int serverBaseConsumption,

    @Positive
    @NotNull
    int consumptionPerPerson,

    @Positive
    @NotNull
    int nbDot
) {}
