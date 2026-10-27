package com.example.backend.parameter;

import com.example.backend.parameter.dto.ParameterRequest;
import com.example.backend.parameter.entity.Parameter;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import org.jspecify.annotations.NonNull;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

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

    @PostMapping("/api/parameter")
    @Operation(
            summary = "Save application parameters",
            description = "Saves the parameters provided by the client."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Parameters successfully saved."
            )
    })
    public ResponseEntity<@NonNull  Void> saveParameter(
            @Valid @RequestBody ParameterRequest request) {

        parameterService.saveSettings(request);

        return ResponseEntity.ok().build();
    }

    @GetMapping("/api/parameter")
    @Operation(
            summary = "Get application parameters",
            description = "Returns the current application parameters."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Parameters successfully retrieved."
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Parameters not found."
            )
    })
    public ResponseEntity<@NonNull Parameter> getParameter() {

        Parameter parameter = parameterService.getSettings();

        return ResponseEntity.ok(parameter);
    }
}