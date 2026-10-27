package com.example.backend.panel;

import com.example.backend.panel.dto.PanelRequest;
import com.example.backend.panel.dto.PanelResponse;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;

import jakarta.validation.Valid;

import org.jspecify.annotations.NonNull;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/panels")
@Tag(
        name = "Panel",
        description = "Endpoints used to manage panels."
)
@SecurityRequirement(name = "bearerAuth")
public class PanelController {

    private final PanelService panelService;

    public PanelController(PanelService panelService) {
        this.panelService = panelService;
    }

    @GetMapping
    @Operation(
            summary = "Get all panels",
            description = "Returns all panels stored in the database."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Panels successfully retrieved."
            )
    })
    public ResponseEntity<@NonNull List<PanelResponse>> getAllPanels() {
        return ResponseEntity.ok(panelService.getAllPanels());
    }

    @GetMapping("/{id}")
    @Operation(
            summary = "Get a panel by ID",
            description = "Returns a panel using its identifier."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Panel successfully retrieved.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = PanelResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Panel not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull PanelResponse> getPanelById(
            @PathVariable Integer id
    ) {
        return ResponseEntity.ok(panelService.getPanelById(id));
    }

    @PostMapping
    @Operation(
            summary = "Create a panel",
            description = "Creates a new panel."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Panel successfully created.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = PanelResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Installation or panel type not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull PanelResponse> createPanel(
            @Valid @RequestBody PanelRequest request
    ) {
        return ResponseEntity.ok(panelService.createPanel(request));
    }

    @PutMapping("/{id}")
    @Operation(
            summary = "Update a panel",
            description = "Updates an existing panel."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Panel successfully updated.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = PanelResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Panel, installation or panel type not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull PanelResponse> updatePanel(
            @PathVariable Integer id,
            @Valid @RequestBody PanelRequest request
    ) {
        return ResponseEntity.ok(
                panelService.updatePanel(id, request)
        );
    }

    @DeleteMapping("/{id}")
    @Operation(
            summary = "Delete a panel",
            description = "Deletes a panel using its identifier."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "204",
                    description = "Panel successfully deleted."
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Panel not found."
            )
    })
    public ResponseEntity<Void> deletePanel(
            @PathVariable Integer id
    ) {
        panelService.deletePanel(id);

        return ResponseEntity.noContent().build();
    }
}