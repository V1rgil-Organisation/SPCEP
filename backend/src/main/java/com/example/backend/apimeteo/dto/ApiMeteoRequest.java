package com.example.backend.apimeteo.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
public record ApiMeteoRequest(
    @NotNull
    String dateStart,

    @NotNull
    String dateEnd,

    // @NotNull
    // Float latitude,

    // @NotNull
    // Float longitude,

    @Positive
    int idInstallation,

    @Positive
    int nbDot
) {}
