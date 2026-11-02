package com.example.backend.battery;

import com.example.backend.battery.dto.BatteryRequest;
import com.example.backend.battery.dto.BatteryResponse;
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
@RequestMapping("/api/installations/{installationId}/batteries")
@PreAuthorize("hasRole('USER')")
@Tag(name = "Battery", description = "Endpoints used to manage the batteries of an installation.")
@SecurityRequirement(name = "bearerAuth")
public class BatteryController {

    private final BatteryService batteryService;

    public BatteryController(BatteryService batteryService) {
        this.batteryService = batteryService;
    }

    @GetMapping
    @Operation(
            summary = "Get all batteries of an installation",
            description = "Returns the batteries of a global installation or one owned by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Batteries successfully retrieved.",
                    content = @Content(
                            mediaType = "application/json",
                            array = @ArraySchema(schema = @Schema(implementation = BatteryResponse.class))
                    )
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Installation not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull List<@NonNull BatteryResponse>> getAllBatteries(
            @PathVariable Integer installationId,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                batteryService.getAllBatteries(installationId, authentication.getName())
        );
    }

    @GetMapping("/{id}")
    @Operation(
            summary = "Get a battery by ID",
            description = "Returns a battery of a global installation or one owned by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Battery successfully retrieved.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = BatteryResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Installation or battery not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull BatteryResponse> getBatteryById(
            @PathVariable Integer installationId,
            @PathVariable Integer id,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                batteryService.getBatteryById(installationId, id, authentication.getName())
        );
    }

    @PostMapping
    @Operation(
            summary = "Create a battery",
            description = "Creates a new battery in an installation owned by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "201",
                    description = "Battery successfully created.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = BatteryResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid request data.",
                    content = @Content
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Installation or battery type not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull BatteryResponse> createBattery(
            @PathVariable Integer installationId,
            @Valid @RequestBody BatteryRequest request,
            Authentication authentication
    ) {
        BatteryResponse createdBattery =
                batteryService.createBattery(installationId, request, authentication.getName());

        return ResponseEntity.status(HttpStatus.CREATED).body(createdBattery);
    }

    @PutMapping("/{id}")
    @Operation(
            summary = "Update a battery",
            description = "Updates a battery of an installation owned by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Battery successfully updated.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = BatteryResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid request data.",
                    content = @Content
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Installation, battery or battery type not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull BatteryResponse> updateBattery(
            @PathVariable Integer installationId,
            @PathVariable Integer id,
            @Valid @RequestBody BatteryRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                batteryService.updateBattery(installationId, id, request, authentication.getName())
        );
    }

    @DeleteMapping("/{id}")
    @Operation(
            summary = "Delete a battery",
            description = "Deletes a battery of an installation owned by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "204",
                    description = "Battery successfully deleted.",
                    content = @Content
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Installation or battery not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull Void> deleteBattery(
            @PathVariable Integer installationId,
            @PathVariable Integer id,
            Authentication authentication
    ) {
        batteryService.deleteBattery(installationId, id, authentication.getName());

        return ResponseEntity.noContent().build();
    }
}