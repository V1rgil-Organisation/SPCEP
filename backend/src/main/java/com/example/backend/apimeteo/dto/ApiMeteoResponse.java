package com.example.backend.apimeteo.dto;

import java.util.List;

public record ApiMeteoResponse (
    List<String> dates,
    List<Float> tiltedIrradiances,
    List<Float> panelPower,
    List<Float> batteryPower

){}