package com.example.backend.scenario;

import com.example.backend.apimeteo.dto.ApiMeteoRequest;
import com.example.backend.apimeteo.dto.ApiMeteoResponse;
import com.example.backend.scenario.dto.ScenarioRequest;
import com.example.backend.scenario.dto.ScenarioResponse;
import com.example.backend.scenario.dto.ScenarioSimuRequest;
import com.example.backend.scenario.dto.ScenarioSimuResponse;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.jspecify.annotations.NonNull;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/scenarios")
@PreAuthorize("hasRole('USER')")
@Tag(name = "Scenario", description = "Endpoints used to manage scenarios.")
@SecurityRequirement(name = "bearerAuth")
public class ScenarioController {

    private final ScenarioService scenarioService;

    public ScenarioController(ScenarioService scenarioService) {
        this.scenarioService = scenarioService;
    }

    @GetMapping
    @Operation(
            summary = "Get all accessible scenarios",
            description = "Returns the global scenarios and the ones owned by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Scenarios successfully retrieved.",
                    content = @Content(
                            mediaType = "application/json",
                            array = @ArraySchema(schema = @Schema(implementation = ScenarioResponse.class))
                    )
            )
    })
    public ResponseEntity<@NonNull List<@NonNull ScenarioResponse>> getAllScenarios(
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                scenarioService.getAllScenarios(authentication.getName())
        );
    }

    @GetMapping("/{id}")
    @Operation(
            summary = "Get a scenario by ID",
            description = "Returns a given global or owned scenario by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Scenario successfully retrieved.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = ScenarioResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Scenario not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull ScenarioResponse> getScenarioById(
            @PathVariable Integer id,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                scenarioService.getScenarioById(id, authentication.getName())
        );
    }

    @GetMapping("/simulate")
    @Operation(
            summary = "Compute meteorological scenario",
            description = "Computes the meteorological scenario with an installation."
    )
    @ApiResponses({
            @ApiResponse(
                responseCode = "200",
                description = "Scenario successfully computed.",
                content = @Content(
                        mediaType = "application/json",
                        schema = @Schema(implementation = ScenarioSimuResponse.class)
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
    public ResponseEntity<@NonNull ScenarioSimuResponse> computeScenario(
        @Valid @RequestBody ScenarioSimuRequest request,
        Authentication authentication
    ) {
        ScenarioSimuResponse computeScen =
                scenarioService.computeScenario(request, authentication.getName());

        return ResponseEntity.ok().body(computeScen);
    }

    @PostMapping
    @Operation(
            summary = "Create a scenario",
            description = "Creates a new scenario owned by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "201",
                    description = "Scenario successfully created.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = ScenarioResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid request data.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull ScenarioResponse> createScenario(
            @Valid @RequestBody ScenarioRequest request,
            Authentication authentication
    ) {
        ScenarioResponse createdScenario = scenarioService.createScenario(request, authentication.getName());

        return ResponseEntity.status(HttpStatus.CREATED).body(createdScenario);
    }

    @PutMapping("/{id}")
    @Operation(
            summary = "Update a scenario",
            description = "Updates an existing scenario owned by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Scenario successfully updated.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = ScenarioResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid request data.",
                    content = @Content
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Scenario not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull ScenarioResponse> updateScenario(
            @PathVariable Integer id,
            @Valid @RequestBody ScenarioRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                scenarioService.updateScenario(id, request, authentication.getName())
        );
    }

    @DeleteMapping("/{id}")
    @Operation(
            summary = "Delete a scenario",
            description = "Deletes a scenario owned by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "204",
                    description = "Scenario successfully deleted.",
                    content = @Content
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Scenario not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull Void> deleteScenario(
            @PathVariable Integer id,
            Authentication authentication
    ) {
        scenarioService.deleteScenario(id, authentication.getName());

        return ResponseEntity.noContent().build();
    }
}
