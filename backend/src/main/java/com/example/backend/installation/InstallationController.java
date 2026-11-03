package com.example.backend.installation;

import com.example.backend.installation.dto.InstallationRequest;
import com.example.backend.installation.dto.InstallationResponse;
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
@RequestMapping("/api/installations")
@PreAuthorize("hasRole('USER')")
@Tag(name = "Installation", description = "Endpoints used to manage installations.")
@SecurityRequirement(name = "bearerAuth")
public class InstallationController {

    private final InstallationService installationService;

    public InstallationController(InstallationService installationService) {
        this.installationService = installationService;
    }

    @GetMapping
    @Operation(
            summary = "Get all accessible installations",
            description = "Returns the global installations and the ones owned by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Installations successfully retrieved.",
                    content = @Content(
                            mediaType = "application/json",
                            array = @ArraySchema(schema = @Schema(implementation = InstallationResponse.class))
                    )
            )
    })
    public ResponseEntity<@NonNull List<@NonNull InstallationResponse>> getAllInstallations(
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                installationService.getAllInstallations(authentication.getName())
        );
    }

    @GetMapping("/{id}")
    @Operation(
            summary = "Get an installation by ID",
            description = "Returns a given global or owned installation by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Installation successfully retrieved.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = InstallationResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Installation not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull InstallationResponse> getInstallationById(
            @PathVariable Integer id,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                installationService.getInstallationById(id, authentication.getName())
        );
    }

    @PostMapping
    @Operation(
            summary = "Create an installation",
            description = "Creates a new installation owned by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "201",
                    description = "Installation successfully created.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = InstallationResponse.class)
                    )
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid request data.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull InstallationResponse> createInstallation(
            @Valid @RequestBody InstallationRequest request,
            Authentication authentication
    ) {
        InstallationResponse createdInstallation = installationService.createInstallation(
                request,
                authentication.getName()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(createdInstallation);
    }

    @PutMapping("/{id}")
    @Operation(
            summary = "Update an installation",
            description = "Updates an existing installation owned by the authenticated user."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Installation successfully updated.",
                    content = @Content(
                            mediaType = "application/json",
                            schema = @Schema(implementation = InstallationResponse.class)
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
    public ResponseEntity<@NonNull InstallationResponse> updateInstallation(
            @PathVariable Integer id,
            @Valid @RequestBody InstallationRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                installationService.updateInstallation(id, request, authentication.getName())
        );
    }

    @DeleteMapping("/{id}")
    @Operation(
            summary = "Delete an installation",
            description = "Deletes an installation owned by the authenticated user and all related panels/batteries."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "204",
                    description = "Installation successfully deleted.",
                    content = @Content
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Installation not found.",
                    content = @Content
            )
    })
    public ResponseEntity<@NonNull Void> deleteInstallation(
            @PathVariable Integer id,
            Authentication authentication
    ) {
        installationService.deleteInstallation(id, authentication.getName());

        return ResponseEntity.noContent().build();
    }
}