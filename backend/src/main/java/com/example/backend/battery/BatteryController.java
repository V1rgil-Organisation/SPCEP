package com.example.backend.battery;

import com.example.backend.battery.dto.BatteryRequest;
import com.example.backend.battery.dto.BatteryResponse;

import io.swagger.v3.oas.annotations.Operation;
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
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@Tag(name = "Battery", description = "Endpoints used to manage batteries")
@SecurityRequirement(name = "bearerAuth")
public class BatteryController {

    private final BatteryService batteryService;

    public BatteryController(BatteryService batteryService) {
        this.batteryService = batteryService;
    }

    @GetMapping("/batteries")
    @Operation(summary = "Get all batteries")
    @ApiResponse(
            responseCode = "200",
            description = "Batteries successfully retrieved."
    )
    public ResponseEntity<@NonNull  List<@NonNull BatteryResponse>> getAllBatteries() {
        return ResponseEntity.ok(batteryService.getAllBatteries());
    }

    @GetMapping("/batteries/{id}")
    @Operation(summary = "Get a battery by ID")
    @ApiResponses({
            @ApiResponse(responseCode = "200",
                    description = "Battery successfully retrieved.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = BatteryResponse.class)
                    )
            ),

            @ApiResponse(responseCode = "404",
                    description = "Battery not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull BatteryResponse> getBatteryById(@PathVariable Integer id) {
        return ResponseEntity.ok(batteryService.getBatteryById(id));
    }

    @PostMapping("/batteries")
    @Operation(summary = "Create a battery")
    @ApiResponses({
            @ApiResponse(responseCode = "201",
                    description = "Battery successfully created.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = BatteryResponse.class)
                    )
            ),
            @ApiResponse(responseCode = "400",
                    description = "Invalid request data.",
                    content = @Content
            ),

            @ApiResponse(responseCode = "404",
                    description = "Installation or battery type not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull BatteryResponse> createBattery(
            @Valid @RequestBody BatteryRequest request
    ) {
        BatteryResponse response = batteryService.createBattery(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PutMapping("/batteries/{id}")
    @Operation(summary = "Update a battery")
    @ApiResponses({
            @ApiResponse(responseCode = "200",
                    description = "Battery successfully updated.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = BatteryResponse.class)
                    )
            ),

            @ApiResponse(responseCode = "400",
                    description = "Invalid request data.",
                    content = @Content
            ),

            @ApiResponse(responseCode = "404",
                    description = "Battery, installation or battery type not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull BatteryResponse> updateBattery(
            @PathVariable Integer id,
            @Valid @RequestBody BatteryRequest request
    ) {
        return ResponseEntity.ok(
                batteryService.updateBattery(id, request)
        );
    }

    @DeleteMapping("/batteries/{id}")
    @Operation(summary = "Delete a battery")
    @ApiResponses({
            @ApiResponse(responseCode = "204",
                    description = "Battery successfully deleted.",
                    content = @Content
            ),

            @ApiResponse(responseCode = "404",
                    description = "Battery not found.",
                    content = @Content
            )

    })
    public ResponseEntity<@NonNull Void> deleteBattery(@PathVariable Integer id) {
        batteryService.deleteBattery(id);
        return ResponseEntity.noContent().build();
    }
}