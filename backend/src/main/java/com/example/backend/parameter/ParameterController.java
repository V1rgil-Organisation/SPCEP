package com.example.backend.parameter;

import com.example.backend.parameter.dto.ParameterRequest;
import com.example.backend.parameter.dto.ParameterResponse;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import org.jspecify.annotations.NonNull;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@Tag(
        name = "Parameter",
        description = "Endpoints used to manage application parameters."
)
@SecurityRequirement(name = "bearerAuth")
public class ParameterController {

    private final ParameterService parameterService;

    public ParameterController(ParameterService parameterService) {
        this.parameterService = parameterService;
    }

    @PutMapping("/api/parameter")
    @Operation(
            summary = "Update application parameters",
            description = "Updates the parameters provided by the client."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Parameters successfully updated.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = ParameterResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid request body.",
                    content = @Content
            )
    })
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<@NonNull ParameterResponse> saveParameter(
            @Valid @RequestBody ParameterRequest request,
            Authentication authentication) {

        String username = authentication.getName();

        return ResponseEntity.ok(
                parameterService.saveSettings(request, username)
        );
    }

    @GetMapping("/api/parameter")
    @Operation(
            summary = "Get application parameters",
            description = "Returns the current application parameters."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Parameters successfully retrieved.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = ParameterResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Parameters not found.",
                    content = @Content
            )
    })
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<ParameterResponse> getParameter(
            Authentication authentication) {

        String username = authentication.getName();

        ParameterResponse parameter =
                parameterService.getSettings(username);

        return ResponseEntity.ok(parameter);
    }
}