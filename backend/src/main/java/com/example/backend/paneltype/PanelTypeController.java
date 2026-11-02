package com.example.backend.paneltype;

import com.example.backend.paneltype.dto.PanelTypeRequest;
import com.example.backend.paneltype.dto.PanelTypeResponse;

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
@RequestMapping("/api/panel-types")
@PreAuthorize("hasRole('USER')")
@Tag(name = "Panel Type", description = "Endpoints used to manage panel types.")
@SecurityRequirement(name = "bearerAuth")
public class PanelTypeController {

    private final PanelTypeService panelTypeService;

    public PanelTypeController(PanelTypeService panelTypeService) {
        this.panelTypeService = panelTypeService;
    }

    @GetMapping
    @Operation(
            summary = "Get all accessible panel types",
            description = "Returns the global panel types and the ones owned by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Panel types successfully retrieved.",
                    content = @Content(
                            mediaType = "application/json",
                            array = @ArraySchema(schema = @Schema(implementation = PanelTypeResponse.class))
                    )
            )
    })
    public ResponseEntity<@NonNull List<PanelTypeResponse>> getAllPanelTypes(
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                panelTypeService.getAllPanelTypes(authentication.getName())
        );
    }

    @GetMapping("/{id}")
    @Operation(
            summary = "Get a accessible panel type",
            description = "Returns a given global or owned panel type by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Panel type successfully retrieved.",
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
            @PathVariable Integer id,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                panelTypeService.getPanelTypeById(id, authentication.getName())
        );
    }

    @PostMapping
    @Operation(
            summary = "Create a panel type",
            description = "Creates a new panel type owned by the authenticated user."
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
            @ApiResponse(responseCode = "400", description = "Invalid request data.", content = @Content)
    })
    public ResponseEntity<@NonNull PanelTypeResponse> createPanelType(
            @Valid @RequestBody PanelTypeRequest request,
            Authentication authentication
    ) {
        PanelTypeResponse createdPanelType = panelTypeService.createPanelType(
                request,
                authentication.getName()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(createdPanelType);
    }

    @PutMapping("/{id}")
    @Operation(
            summary = "Update a panel type",
            description = "Updates an existing panel type owned by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Panel type successfully updated.",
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
            @Valid @RequestBody PanelTypeRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                panelTypeService.updatePanelType(id, request, authentication.getName())
        );
    }

    @DeleteMapping("/{id}")
    @Operation(
            summary = "Delete a panel type",
            description = "Deletes a panel type owned by the authenticated user, along with its associated panels."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "204",
                    description = "Panel type successfully deleted."
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Panel type not found.",
                    content = @Content
            )
    })
    public ResponseEntity<Void> deletePanelType(
            @PathVariable Integer id,
            Authentication authentication
    ) {
        panelTypeService.deletePanelType(id, authentication.getName());

        return ResponseEntity.noContent().build();
    }
}