package com.example.backend.installation;

import com.example.backend.installation.dto.InstallationResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.jspecify.annotations.NonNull;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/installations")
@Tag(
        name = "Installation",
        description = "Endpoints used to manage installations."
)
@SecurityRequirement(name = "bearerAuth")
public class InstallationController {

    private final InstallationService installationService;

    public InstallationController(InstallationService installationService) {
        this.installationService = installationService;
    }

    @GetMapping
    @Operation(
            summary = "Get all installations",
            description = "Returns all installations stored in the database."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Installations successfully retrieved."
            )
    })
    public ResponseEntity<@NonNull List<InstallationResponse>> getAllInstallations() {
        return ResponseEntity.ok(installationService.getAllInstallations());
    }
}