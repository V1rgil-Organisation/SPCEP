package com.example.backend.scenario.dto;

import java.time.Instant;
import java.util.List;

public record  ScenarioSimuResponse (
    List<Instant> dates,
    List<String> events,        //sun, rain, night
    List<Float> panelsPower,
    List<Float> batteryPower,
    List<Float> serverConsumption,
    List<Float> serverConsumptionWanted
){}
