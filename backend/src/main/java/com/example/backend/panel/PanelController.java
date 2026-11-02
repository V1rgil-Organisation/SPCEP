package com.example.backend.panel;

import com.example.backend.panel.dto.PanelRequest;
import com.example.backend.panel.dto.PanelResponse;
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
@RequestMapping("/api/installations/{installationId}/panels")
@PreAuthorize("hasRole('USER')")
@Tag(name = "Panel", description = "Endpoints used to manage the panels of an installation.")
@SecurityRequirement(name = "bearerAuth")
public class PanelController {

    private final PanelService panelService;

    public PanelController(PanelService panelService) {
        this.panelService = panelService;
    }

    @GetMapping
    @Operation(
            summary = "Get all panels of an installation",
            description = "Returns the panels of an installation owned by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Panels successfully retrieved.",
                    content = @Content(
                            mediaType = "application/json",
                            array = @ArraySchema(schema = @Schema(implementation = PanelResponse.class))
                    )
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Installation not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull List<PanelResponse>> getAllPanels(
            @PathVariable Integer installationId,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                panelService.getAllPanels(installationId, authentication.getName())
        );
    }

    @GetMapping("/{id}")
    @Operation(
            summary = "Get a panel by ID",
            description = "Returns a panel of an installation owned by the authenticated user."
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
                    description = "Installation or panel not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull PanelResponse> getPanelById(
            @PathVariable Integer installationId,
            @PathVariable Integer id,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                panelService.getPanelById(installationId, id, authentication.getName())
        );
    }

    @PostMapping
    @Operation(
            summary = "Create a panel",
            description = "Creates a new panel in an installation owned by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "201",
                    description = "Panel successfully created.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = PanelResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid request data.",
                    content = @Content
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Installation or panel type not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull PanelResponse> createPanel(
            @PathVariable Integer installationId,
            @Valid @RequestBody PanelRequest request,
            Authentication authentication
    ) {
        PanelResponse createdPanel =
                panelService.createPanel(installationId, request, authentication.getName());

        return ResponseEntity.status(HttpStatus.CREATED).body(createdPanel);
    }

    @PutMapping("/{id}")
    @Operation(
            summary = "Update a panel",
            description = "Updates a panel of an installation owned by the authenticated user."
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
                    responseCode = "400",
                    description = "Invalid request data.",
                    content = @Content
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Installation, panel or panel type not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull PanelResponse> updatePanel(
            @PathVariable Integer installationId,
            @PathVariable Integer id,
            @Valid @RequestBody PanelRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                panelService.updatePanel(installationId, id, request, authentication.getName())
        );
    }

    @DeleteMapping("/{id}")
    @Operation(
            summary = "Delete a panel",
            description = "Deletes a panel of an installation owned by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "204",
                    description = "Panel successfully deleted."
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Installation or panel not found.",
                    content = @Content
            )
    })
    public ResponseEntity<Void> deletePanel(
            @PathVariable Integer installationId,
            @PathVariable Integer id,
            Authentication authentication
    ) {
        panelService.deletePanel(installationId, id, authentication.getName());

        return ResponseEntity.noContent().build();
    }
}