package com.example.backend.installation;

import com.example.backend.installation.dto.InstallationResponse;
import com.example.backend.installation.entity.Installation;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class InstallationService {

    private final InstallationRepository installationRepository;

    public InstallationService(InstallationRepository installationRepository) {
        this.installationRepository = installationRepository;
    }

    public List<InstallationResponse> getAllInstallations(String username) {
        return installationRepository.findAllAccessibleByUsername(username)
                .stream()
                .map(this::toInstallationResponse)
                .toList();
    }

    private InstallationResponse toInstallationResponse(Installation installation) {
        return new InstallationResponse(
                installation.getId(),
                installation.getName(),
                installation.getDescription()
        );
    }
}