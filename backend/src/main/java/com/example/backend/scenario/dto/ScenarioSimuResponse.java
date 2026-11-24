package com.example.backend.scenario.dto;

import java.util.List;

public record  ScenarioSimuResponse (
    List<String> dates,
    List<String> events,        //sun, rain, night
    List<Float> panelsPower,
    List<Float> batteryPower,
    List<Float> serverConsumption
){}
