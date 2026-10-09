package com.example.backend.installation;

import com.example.backend.installation.entity.Installation;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InstallationService {

    private final InstallationRepository installationRepository;

    public InstallationService(InstallationRepository installationRepository) {
        this.installationRepository = installationRepository;
    }

    public List<Installation> getAllInstallations() {
        return installationRepository.findAll();
    }
}