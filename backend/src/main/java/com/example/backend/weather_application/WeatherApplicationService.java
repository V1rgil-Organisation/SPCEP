package com.example.backend.weather_application;

import com.example.backend.weather_application.dto.WeatherApplicationResponse;
import com.example.backend.weather_application.dto.WeatherResponse;
import com.example.backend.weather_application.dto.WeatherApplicationRequest;
import com.example.backend.weather_application.dto.WeatherRequest;
import com.example.backend.weather_application.entity.WeatherApplication;
import com.example.backend.weather_application.entity.WeatherApplicationId;
import com.example.backend.weather.entity.Weather;
import com.example.backend.period.entity.Period;
import com.example.backend.weather.WeatherRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashSet;
import java.util.List;
import java.util.Objects;
import java.util.Set;

@Service
@Transactional(readOnly = true)
public class WeatherApplicationService {

    private final WeatherApplicationRepository weatherApplicationRepository;
    private final WeatherRepository weatherRepository;

    public WeatherApplicationService(
            WeatherApplicationRepository weatherApplicationRepository,
            WeatherRepository weatherRepository
    ) {
        this.weatherApplicationRepository = weatherApplicationRepository;
        this.weatherRepository = weatherRepository;
    }

    public List<WeatherApplicationResponse> getWeatherApplicationsByPeriodId(Integer periodId) {
        return weatherApplicationRepository.findByPeriod_Id(periodId)
                .stream()
                .map(this::toWeatherApplicationResponse)
                .toList();
    }

    @Transactional
    public void synchronizeWeatherApplications(
            Period period,
            List<WeatherApplicationRequest> requests
    ) {
        Set<Integer> weatherIds = new HashSet<>();
        java.util.Map<Integer, Weather> validatedWeathers = new java.util.HashMap<>();

        for (WeatherApplicationRequest request : requests) {
            WeatherRequest weatherRequest = request.weather();
            if (!weatherIds.add(weatherRequest.id())) {
                throw badRequest("Each weather must be unique.");
            }

            Weather weather = weatherRepository.findById(weatherRequest.id())
                    .orElseThrow(() -> badRequest(
                            "Weather not found with id: " + weatherRequest.id()
                    ));

            validateWeatherMatchesDatabase(weatherRequest, weather);
            validatedWeathers.put(weather.getId(), weather);
        }

        weatherApplicationRepository.deleteByPeriod_Id(period.getId());

        for (WeatherApplicationRequest request : requests) {
            WeatherRequest weatherRequest = request.weather();
            Weather weather = validatedWeathers.get(weatherRequest.id());
            WeatherApplicationId applicationId = new WeatherApplicationId();
            applicationId.setPeriodId(period.getId());
            applicationId.setWeatherId(weather.getId());

            WeatherApplication application = new WeatherApplication();
            application.setId(applicationId);
            application.setPeriod(period);
            application.setWeather(weather);
            application.setWeatherWeight(request.weatherWeight());
            weatherApplicationRepository.save(application);
        }
    }

    private void validateWeatherMatchesDatabase(WeatherRequest request, Weather weather) {
        if (!Objects.equals(weather.getName(), request.name())
                || !Objects.equals(weather.getCloudCover(), request.cloudCover())
                || !Objects.equals(weather.getFcloud(), request.fcloud())) {
            throw badRequest(
                    "Weather characteristics do not match weather id: " + request.id()
            );
        }
    }

    private ResponseStatusException badRequest(String message) {
        return new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
    }

    private WeatherApplicationResponse toWeatherApplicationResponse(
            WeatherApplication weatherApplication
    ) {
        Weather weather = weatherApplication.getWeather();

        WeatherResponse weatherResponse = new WeatherResponse(
                weather.getId(),
                weather.getName(),
                weather.getCloudCover(),
                weather.getFcloud()
        );

        return new WeatherApplicationResponse(
                weatherResponse,
                weatherApplication.getWeatherWeight()
        );
    }
}
