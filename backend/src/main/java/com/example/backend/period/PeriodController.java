package com.example.backend.period;

import com.example.backend.period.dto.PeriodRequest;
import com.example.backend.period.dto.PeriodResponse;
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
@RequestMapping("/api/scenarios/{scenarioId}/periods")
@PreAuthorize("hasRole('USER')")
@Tag(name = "Period", description = "Endpoints used to manage scenario periods.")
@SecurityRequirement(name = "bearerAuth")
public class PeriodController {

    private final PeriodService periodService;

    public PeriodController(PeriodService periodService) {
        this.periodService = periodService;
    }

    @GetMapping
    @Operation(summary = "Get all periods", description = "Returns all periods of an accessible scenario.")
    @ApiResponse(
            responseCode = "200",
            description = "Periods successfully retrieved.",
            content = @Content(
                    mediaType = "application/json",
                    array = @ArraySchema(schema = @Schema(implementation = PeriodResponse.class))
            )
    )
    public ResponseEntity<@NonNull List<@NonNull PeriodResponse>> getAllPeriods(
            @PathVariable Integer scenarioId,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                periodService.getAllPeriods(scenarioId, authentication.getName())
        );
    }

    @GetMapping("/{periodId}")
    @Operation(summary = "Get a period by ID", description = "Returns a period of an accessible scenario.")
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Period successfully retrieved.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = PeriodResponse.class)
                    )
            ),
            @ApiResponse(responseCode = "404", description = "Scenario or period not found.", content = @Content)
    })
    public ResponseEntity<@NonNull PeriodResponse> getPeriodById(
            @PathVariable Integer scenarioId,
            @PathVariable Integer periodId,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                periodService.getPeriodById(scenarioId, periodId, authentication.getName())
        );
    }

    @PostMapping
    @Operation(summary = "Create a period", description = "Creates a period in a scenario owned by the authenticated user.")
    @ApiResponses({
            @ApiResponse(
                    responseCode = "201",
                    description = "Period successfully created.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = PeriodResponse.class)
                    )
            ),
            @ApiResponse(responseCode = "400", description = "Invalid request data.", content = @Content),
            @ApiResponse(responseCode = "404", description = "Scenario not found.", content = @Content)
    })
    public ResponseEntity<@NonNull PeriodResponse> createPeriod(
            @PathVariable Integer scenarioId,
            @Valid @RequestBody PeriodRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.status(HttpStatus.CREATED).body(
                periodService.createPeriod(scenarioId, request, authentication.getName())
        );
    }

    @PutMapping("/{periodId}")
    @Operation(summary = "Update a period", description = "Updates a period in a scenario owned by the authenticated user.")
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Period successfully updated.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = PeriodResponse.class)
                    )
            ),
            @ApiResponse(responseCode = "400", description = "Invalid request data.", content = @Content),
            @ApiResponse(responseCode = "404", description = "Scenario or period not found.", content = @Content)
    })
    public ResponseEntity<@NonNull PeriodResponse> updatePeriod(
            @PathVariable Integer scenarioId,
            @PathVariable Integer periodId,
            @Valid @RequestBody PeriodRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                periodService.updatePeriod(
                        scenarioId,
                        periodId,
                        request,
                        authentication.getName()
                )
        );
    }

    @DeleteMapping("/{periodId}")
    @Operation(summary = "Delete a period", description = "Deletes a period in a scenario owned by the authenticated user.")
    @ApiResponses({
            @ApiResponse(responseCode = "204", description = "Period successfully deleted.", content = @Content),
            @ApiResponse(responseCode = "404", description = "Scenario or period not found.", content = @Content)
    })
    public ResponseEntity<@NonNull Void> deletePeriod(
            @PathVariable Integer scenarioId,
            @PathVariable Integer periodId,
            Authentication authentication
    ) {
        periodService.deletePeriod(scenarioId, periodId, authentication.getName());

        return ResponseEntity.noContent().build();
    }
}
