package com.example.backend.batterytype;

import com.example.backend.batterytype.dto.BatteryTypeRequest;
import com.example.backend.batterytype.dto.BatteryTypeResponse;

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
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/battery-types")
@PreAuthorize("hasRole('USER')")
@Tag(name = "Battery Type", description = "Endpoints used to manage battery types.")
@SecurityRequirement(name = "bearerAuth")
public class BatteryTypeController {

    private final BatteryTypeService batteryTypeService;

    public BatteryTypeController(BatteryTypeService batteryTypeService) {
        this.batteryTypeService = batteryTypeService;
    }

    @GetMapping
    @Operation(
            summary = "Get all accessible battery types",
            description = "Returns the global battery types and the ones owned by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Battery types successfully retrieved.",
                    content = @Content(
                            mediaType = "application/json",
                            array = @ArraySchema(schema = @Schema(implementation = BatteryTypeResponse.class))
                    )
            )
    })
    public ResponseEntity<@NonNull List<@NonNull BatteryTypeResponse>> getAllBatteryTypes(
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                batteryTypeService.getAllBatteryTypes(authentication.getName())
        );
    }

    @GetMapping("/{id}")
    @Operation(
            summary = "Get a battery type by ID",
            description = "Returns a given global or owned battery type by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Battery type successfully retrieved.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = BatteryTypeResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Battery type not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull BatteryTypeResponse> getBatteryTypeById(
            @PathVariable Integer id,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                batteryTypeService.getBatteryTypeById(id, authentication.getName())
        );
    }

    @PostMapping
    @Operation(
            summary = "Create a battery type",
            description = "Creates a new battery type owned by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "201",
                    description = "Battery type successfully created.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = BatteryTypeResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid request data.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull BatteryTypeResponse> createBatteryType(
            @Valid @RequestBody BatteryTypeRequest request,
            Authentication authentication
    ) {
        BatteryTypeResponse createdBatteryType = batteryTypeService.createBatteryType(
                request,
                authentication.getName()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(createdBatteryType);
    }

    @PutMapping("/{id}")
    @Operation(
            summary = "Update a battery type",
            description = "Updates an existing battery type owned by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Battery type successfully updated.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = BatteryTypeResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid request data.",
                    content = @Content
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Battery type not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull BatteryTypeResponse> updateBatteryType(
            @PathVariable Integer id,
            @Valid @RequestBody BatteryTypeRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                batteryTypeService.updateBatteryType(id, request, authentication.getName())
        );
    }

    @DeleteMapping("/{id}")
    @Operation(
            summary = "Delete a battery type",
            description = "Deletes a battery type owned by the authenticated user, along with its associated panels."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "204",
                    description = "Battery type successfully deleted.",
                    content = @Content
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Battery type not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull Void> deleteBatteryType(
            @PathVariable Integer id,
            Authentication authentication
    ) {
        batteryTypeService.deleteBatteryType(id, authentication.getName());

        return ResponseEntity.noContent().build();
    }
}