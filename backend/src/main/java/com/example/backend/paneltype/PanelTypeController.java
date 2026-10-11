package com.example.backend.paneltype;

import com.example.backend.paneltype.dto.PanelTypeRequest;
import com.example.backend.paneltype.dto.PanelTypeResponse;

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
@RequestMapping("/api/panel-types")
@Tag(
        name = "Panel Type",
        description = "Endpoints used to manage panel types."
)
public class PanelTypeController {

    private final PanelTypeService panelTypeService;

    public PanelTypeController(PanelTypeService panelTypeService) {
        this.panelTypeService = panelTypeService;
    }

    @GetMapping
    @Operation(
            summary = "Get all panel types",
            description = "Returns all panel types stored in the database."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Panel types successfully retrieved."
            )
    })
    public ResponseEntity<@NonNull List<PanelTypeResponse>>
    getAllPanelTypes() {
        return ResponseEntity.ok(
                panelTypeService.getAllPanelTypes()
        );
    }

    @GetMapping("/{id}")
    @Operation(
            summary = "Get a panel type by ID",
            description = "Returns a panel type using its identifier."
    )

    @ApiResponses({
            @ApiResponse(
                    responseCode = "201",
                    description = "Panel type successfully created.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = PanelTypeResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Panel type not found.",
                    content = @Content
            )
    })

    public ResponseEntity<@NonNull PanelTypeResponse> getPanelTypeById(
            @PathVariable Integer id
    ) {
        return ResponseEntity.ok(
                panelTypeService.getPanelTypeById(id)
        );
    }

    @PostMapping
    @Operation(
            summary = "Create a panel type",
            description = "Creates a new panel type."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "201",
                    description = "Panel type successfully created.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = PanelTypeResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid request data.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull PanelTypeResponse> createPanelType(
            @Valid @RequestBody PanelTypeRequest request
    ) {
        PanelTypeResponse response = panelTypeService.createPanelType(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @PutMapping("/{id}")
    @Operation(
            summary = "Update a panel type",
            description = "Updates an existing panel type."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "201",
                    description = "Panel type successfully created.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = PanelTypeResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid request data.",
                    content = @Content
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Panel type not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull PanelTypeResponse> updatePanelType(
            @PathVariable Integer id,
            @Valid @RequestBody PanelTypeRequest request
    ) {
        return ResponseEntity.ok(
                panelTypeService.updatePanelType(id, request)
        );
    }

    @DeleteMapping("/{id}")
    @Operation(
            summary = "Delete a panel type",
            description = "Deletes a panel type using its identifier."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "204",
                    description = "Panel type successfully deleted."
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Panel type not found."
            ),
            @ApiResponse(
                    responseCode = "409",
                    description = "Panel type is referenced by existing panels."
            )
    })
    public ResponseEntity<Void> deletePanelType(
            @PathVariable Integer id
    ) {
        panelTypeService.deletePanelType(id);

        return ResponseEntity.noContent().build();
    }
}