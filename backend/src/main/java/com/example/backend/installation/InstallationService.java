package com.example.backend.installation;
import com.example.backend.installation.dto.InstallationResponse;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InstallationService {

    private final InstallationRepository installationRepository;

    public InstallationService(InstallationRepository installationRepository) {
        this.installationRepository = installationRepository;
    }

    public List<InstallationResponse> getAllInstallations() {
        return installationRepository.findAll()
                .stream()
                .map(installation -> new InstallationResponse(
                        installation.getId(),
                        installation.getName(),
                        installation.getDescription()
                ))
                .toList();
    }
}