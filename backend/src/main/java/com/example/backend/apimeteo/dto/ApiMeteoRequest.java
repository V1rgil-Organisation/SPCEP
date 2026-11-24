package com.example.backend.apimeteo.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
public record ApiMeteoRequest(
    @NotNull
    String dateEnd,

    @Positive
    int idInstallation,

    @Positive
    int nbDot
) {}
