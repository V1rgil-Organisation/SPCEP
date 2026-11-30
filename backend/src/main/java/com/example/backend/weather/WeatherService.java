package com.example.backend.weather;

import com.example.backend.weather.dto.WeatherResponse;
import com.example.backend.weather.entity.Weather;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class WeatherService {

    private final WeatherRepository weatherRepository;

    public WeatherService(WeatherRepository weatherRepository) {
        this.weatherRepository = weatherRepository;
    }

    public List<WeatherResponse> getWeather() {
        return weatherRepository.findAll()
                .stream()
                .map(this::toWeatherResponse)
                .toList();
    }

    public WeatherResponse getWeatherById(Integer id) {
        Weather weather = weatherRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Weather not found with id: " + id
                ));

        return toWeatherResponse(weather);
    }

    private WeatherResponse toWeatherResponse(Weather weather) {
        return new WeatherResponse(
                weather.getId(),
                weather.getName(),
                weather.getCloudCover(),
                weather.getFcloud()
        );
    }
}
