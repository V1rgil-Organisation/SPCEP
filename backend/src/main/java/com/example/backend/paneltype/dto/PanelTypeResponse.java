package com.example.backend.paneltype.dto;

import java.math.BigDecimal;

public record PanelTypeResponse(
        Integer id,
        Integer user_id,
        String name,
        Float power,
        BigDecimal efficiency
) {
}