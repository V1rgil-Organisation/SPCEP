package com.example.backend.apimeteo;

import org.jspecify.annotations.NonNull;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.apimeteo.dto.ApiMeteoRequest;
import com.example.backend.apimeteo.dto.ApiMeteoResponse;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/apimeteo")
@PreAuthorize("hasRole('USER')")
@Tag(name = "Meteo", description = "Endpoints used to manage the meteorological data of an installation.")
@SecurityRequirement(name = "bearerAuth")
public class ApiMeteoController {
    private final ApiMeteoService apiMeteoService;

    public ApiMeteoController(ApiMeteoService apiMeteoService) {
        this.apiMeteoService = apiMeteoService;
    }

    @PostMapping
    @Operation(
            summary = "Compute meteorological scenario",
            description = "Computes the meteorological scenario for an installation."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Scenario successfully computed.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = ApiMeteoResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid request data.",
                    content = @Content
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Installation not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull ApiMeteoResponse> computeScenario(
            @Valid @RequestBody ApiMeteoRequest request,
            Authentication authentication
    ) {
        ApiMeteoResponse computeScenario =
                apiMeteoService.computescenario(request);

        return ResponseEntity.ok().body(computeScenario);
    }
}
