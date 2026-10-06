package com.example.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@Tag(
        name = "Health",
        description = "Endpoints used to check the availability of the application"
)
public class HealthController {

    @GetMapping("/api/health")
    @Operation(
            summary = "Check API availability",
            description = "Checks whether the API is available and responding to HTTP requests."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "API is available and responding normally."
            )
    })
    public String health() {
        return "OK";
    }
}