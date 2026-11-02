package com.example.backend.installation;

import com.example.backend.installation.dto.InstallationResponse;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;

import org.jspecify.annotations.NonNull;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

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
    public ResponseEntity<@NonNull List<InstallationResponse>> getAllInstallations(
            Authentication authentication
    ) {
        return ResponseEntity.ok(
                installationService.getAllInstallations(authentication.getName())
        );
    }
}