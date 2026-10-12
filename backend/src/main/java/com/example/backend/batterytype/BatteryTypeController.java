package com.example.backend.batterytype;

import com.example.backend.batterytype.dto.BatteryTypeRequest;
import com.example.backend.batterytype.dto.BatteryTypeResponse;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;

import jakarta.validation.Valid;

import org.jspecify.annotations.NonNull;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/battery-types")
@Tag(
        name = "Battery Type",
        description = "API for managing battery types"
)
public class BatteryTypeController {

    private final BatteryTypeService batteryTypeService;

    public BatteryTypeController(BatteryTypeService batteryTypeService) {
        this.batteryTypeService = batteryTypeService;
    }

    @GetMapping
    @Operation(summary = "Get all battery types")
    @ApiResponse(
            responseCode = "200",
            description = "Battery types successfully retrieved.",
            content = @Content
    )
    public ResponseEntity<@NonNull List<@NonNull BatteryTypeResponse>> getAllBatteryTypes() {
        return ResponseEntity.ok(
                batteryTypeService.getAllBatteryTypes()
        );
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get a battery type by ID")
    @ApiResponses({
            @ApiResponse(responseCode = "200",
                    description = "Battery type successfully retrieved.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = BatteryTypeResponse.class)
                    )
            ),
            @ApiResponse(responseCode = "404",
                    description = "Battery type not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull BatteryTypeResponse> getBatteryTypeById(
            @PathVariable Integer id
    ) {
        return ResponseEntity.ok(
                batteryTypeService.getBatteryTypeById(id)
        );
    }

    @PostMapping
    @Operation(summary = "Create a battery type")
    @ApiResponses({
            @ApiResponse(responseCode = "201",
                    description = "Battery type successfully created.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = BatteryTypeResponse.class)
                    )
            ),
            @ApiResponse(responseCode = "400",
                    description = "Invalid request data.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull BatteryTypeResponse> createBatteryType(
            @Valid @RequestBody BatteryTypeRequest request
    ) {
        BatteryTypeResponse response =
                batteryTypeService.createBatteryType(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update a battery type")
    @ApiResponses({
            @ApiResponse(responseCode = "200",
                    description = "Battery type successfully updated.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = BatteryTypeResponse.class)
                    )
            ),
            @ApiResponse(responseCode = "400",
                    description = "Invalid request data.",
                    content = @Content
            ),
            @ApiResponse(responseCode = "404",
                    description = "Battery type not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull BatteryTypeResponse> updateBatteryType(
            @PathVariable Integer id,
            @Valid @RequestBody BatteryTypeRequest request
    ) {
        return ResponseEntity.ok(
                batteryTypeService.updateBatteryType(id, request)
        );
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a battery type")
    @ApiResponses({
            @ApiResponse(responseCode = "204",
                    description = "Battery type successfully deleted.",
                    content = @Content
            ),
            @ApiResponse(responseCode = "404",
                    description = "Battery type not found.",
                    content = @Content
            ),
            @ApiResponse(responseCode = "409",
                    description = "Battery type is still used by batteries.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull Void> deleteBatteryType(
            @PathVariable Integer id
    ) {
        batteryTypeService.deleteBatteryType(id);
        return ResponseEntity.noContent().build();
    }
}