package com.example.backend.installation;

import com.example.backend.battery.BatteryRepository;
import com.example.backend.installation.dto.InstallationRequest;
import com.example.backend.installation.dto.InstallationResponse;
import com.example.backend.installation.entity.Installation;
import com.example.backend.panel.PanelRepository;
import com.example.backend.user.UserRepository;
import com.example.backend.user.entity.User;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class InstallationService {

    private final InstallationRepository installationRepository;
    private final PanelRepository panelRepository;
    private final BatteryRepository batteryRepository;
    private final UserRepository userRepository;

    public InstallationService(
            InstallationRepository installationRepository,
            PanelRepository panelRepository,
            BatteryRepository batteryRepository,
            UserRepository userRepository
    ) {
        this.installationRepository = installationRepository;
        this.panelRepository = panelRepository;
        this.batteryRepository = batteryRepository;
        this.userRepository = userRepository;
    }

    public List<InstallationResponse> getAllInstallations(String username) {
        return installationRepository.findAllAccessibleByUsername(username)
                .stream()
                .map(this::toInstallationResponse)
                .toList();
    }

    public InstallationResponse getInstallationById(Integer id, String username) {
        return toInstallationResponse(findAccessibleInstallationOrThrow(id, username));
    }

    @Transactional
    public InstallationResponse createInstallation(InstallationRequest request, String username) {
        Installation installation = new Installation();
        installation.setUser(findUserByNameOrThrow(username));
        copyRequestToInstallation(request, installation);

        return toInstallationResponse(installationRepository.save(installation));
    }

    @Transactional
    public InstallationResponse updateInstallation(Integer id, InstallationRequest request, String username) {
        Installation installation = findOwnedInstallationOrThrow(id, username);
        copyRequestToInstallation(request, installation);

        return toInstallationResponse(installationRepository.save(installation));
    }

    @Transactional
    public void deleteInstallation(Integer id, String username) {
        Installation installation = findOwnedInstallationOrThrow(id, username);

        panelRepository.deleteAll(panelRepository.findByInstallation_Id(id));
        batteryRepository.deleteAll(batteryRepository.findByInstallation_Id(id));
        installationRepository.delete(installation);
    }

    private Installation findAccessibleInstallationOrThrow(Integer id, String username) {
        return installationRepository.findAccessibleByIdAndUsername(id, username)
                .orElseThrow(() -> installationNotFound(id));
    }

    private Installation findOwnedInstallationOrThrow(Integer id, String username) {
        return installationRepository.findOwnedByIdAndUsername(id, username)
                .orElseThrow(() -> installationNotFound(id));
    }

    private User findUserByNameOrThrow(String username) {
        return userRepository.findByName(username)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found with name: " + username
                ));
    }

    private ResponseStatusException installationNotFound(Integer id) {
        return new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Installation not found with id: " + id
        );
    }

    private void copyRequestToInstallation(InstallationRequest request, Installation installation) {
        installation.setName(request.name());
        installation.setDescription(request.description());
    }

    private InstallationResponse toInstallationResponse(Installation installation) {
        Integer ownerId = installation.getUser() != null ? installation.getUser().getId() : null;

        return new InstallationResponse(
                installation.getId(),
                ownerId,
                installation.getName(),
                installation.getDescription()
        );
    }
}