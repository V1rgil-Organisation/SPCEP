package com.example.backend.weather;

import com.example.backend.weather.dto.WeatherResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.jspecify.annotations.NonNull;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/weathers")
@PreAuthorize("hasRole('USER')")
@Tag(name = "Weather", description = "Endpoints used to read meteorological weather data.")
@SecurityRequirement(name = "bearerAuth")
public class WeatherController {

    private final WeatherService weatherService;

    public WeatherController(WeatherService weatherService) {
        this.weatherService = weatherService;
    }

    @GetMapping
    @Operation(
            summary = "Get all weather entries",
            description = "Returns all available weather entries."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Weather entries successfully retrieved.",
                    content = @Content(
                            mediaType = "application/json",
                            array = @ArraySchema(schema = @Schema(implementation = WeatherResponse.class))
                    )
            )
    })
    public ResponseEntity<@NonNull List<@NonNull WeatherResponse>> getWeather() {
        return ResponseEntity.ok(weatherService.getWeather());
    }

    @GetMapping("/{id}")
    @Operation(
            summary = "Get a weather entry by ID",
            description = "Returns a weather entry with the requested ID."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Weather entry successfully retrieved.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = WeatherResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Weather entry not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull WeatherResponse> getWeatherById(
            @PathVariable Integer id
    ) {
        return ResponseEntity.ok(weatherService.getWeatherById(id));
    }
}
