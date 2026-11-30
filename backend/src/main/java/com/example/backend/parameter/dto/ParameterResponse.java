package com.example.backend.parameter.dto;

import java.math.BigDecimal;

public record ParameterResponse(
        BigDecimal latitude,
        BigDecimal longitude,
        BigDecimal connectionCost,
        BigDecimal idle
) {
}