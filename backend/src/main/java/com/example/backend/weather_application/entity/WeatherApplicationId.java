package com.example.backend.weather_application.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

import java.io.Serial;
import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class WeatherApplicationId implements Serializable {
    @Serial
    private static final long serialVersionUID = 3975200257008824192L;
    @Column(name = "period_id", columnDefinition = "int UNSIGNED not null")
    private Integer periodId;

    @Column(name = "weather_id", columnDefinition = "int UNSIGNED not null")
    private Integer weatherId;

    public Integer getPeriodId() {
        return periodId;
    }

    public void setPeriodId(Integer periodId) {
        this.periodId = periodId;
    }

    public Integer getWeatherId() {
        return weatherId;
    }

    public void setWeatherId(Integer weatherId) {
        this.weatherId = weatherId;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        WeatherApplicationId entity = (WeatherApplicationId) o;
        return Objects.equals(this.periodId, entity.periodId) &&
                Objects.equals(this.weatherId, entity.weatherId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(periodId, weatherId);
    }
}