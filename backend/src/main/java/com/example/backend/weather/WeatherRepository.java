package com.example.backend.weather;

import com.example.backend.weather.entity.Weather;
import org.jspecify.annotations.NonNull;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface WeatherRepository
        extends JpaRepository<@NonNull Weather, @NonNull Integer> {
}
