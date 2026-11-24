package com.example.backend.weather_application.entity;

import com.example.backend.period.entity.Period;
import com.example.backend.weather.entity.Weather;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

@Entity
@Table(name = "weather_application")
public class WeatherApplication {
    @EmbeddedId
    private WeatherApplicationId id;

    @MapsId("periodId")
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @OnDelete(action = OnDeleteAction.CASCADE)
    @JoinColumn(name = "period_id", nullable = false)
    private Period period;

    @MapsId("weatherId")
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @OnDelete(action = OnDeleteAction.CASCADE)
    @JoinColumn(name = "weather_id", nullable = false)
    private Weather weather;

    @NotNull
    @Column(name = "weather_weight", nullable = false)
    private Integer weatherWeight;

    public WeatherApplicationId getId() {
        return id;
    }

    public void setId(WeatherApplicationId id) {
        this.id = id;
    }

    public Period getPeriod() {
        return period;
    }

    public void setPeriod(Period period) {
        this.period = period;
    }

    public Weather getWeather() {
        return weather;
    }

    public void setWeather(Weather weather) {
        this.weather = weather;
    }

    public Integer getWeatherWeight() {
        return weatherWeight;
    }

    public void setWeatherWeight(Integer weatherWeight) {
        this.weatherWeight = weatherWeight;
    }

}