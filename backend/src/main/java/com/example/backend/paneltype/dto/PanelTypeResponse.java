package com.example.backend.paneltype.dto;

import java.math.BigDecimal;

public record PanelTypeResponse(
        Integer id,
        Integer userId,
        String name,
        Float power,
        BigDecimal efficiency
) {
}