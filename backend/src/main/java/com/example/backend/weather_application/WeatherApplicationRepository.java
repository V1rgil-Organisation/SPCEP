package com.example.backend.weather_application;

import com.example.backend.weather_application.entity.WeatherApplication;
import com.example.backend.weather_application.entity.WeatherApplicationId;
import org.jspecify.annotations.NonNull;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WeatherApplicationRepository
        extends JpaRepository<@NonNull WeatherApplication, @NonNull WeatherApplicationId> {

    List<WeatherApplication> findByPeriod_Id(Integer periodId);

    void deleteByPeriod_Id(Integer periodId);
}
