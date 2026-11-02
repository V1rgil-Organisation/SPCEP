package com.example.backend.panel;

import com.example.backend.installation.InstallationRepository;
import com.example.backend.installation.entity.Installation;
import com.example.backend.panel.dto.PanelRequest;
import com.example.backend.panel.dto.PanelResponse;
import com.example.backend.panel.entity.Panel;
import com.example.backend.paneltype.PanelTypeRepository;
import com.example.backend.paneltype.entity.PanelType;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class PanelService {

    private final PanelRepository panelRepository;
    private final InstallationRepository installationRepository;
    private final PanelTypeRepository panelTypeRepository;

    public PanelService(
            PanelRepository panelRepository,
            InstallationRepository installationRepository,
            PanelTypeRepository panelTypeRepository
    ) {
        this.panelRepository = panelRepository;
        this.installationRepository = installationRepository;
        this.panelTypeRepository = panelTypeRepository;
    }

    public List<PanelResponse> getAllPanels(Integer installationId, String username) {
        Installation installation = findAccessibleInstallationOrThrow(installationId, username);

        return panelRepository.findByInstallation_Id(installation.getId())
                .stream()
                .map(this::toPanelResponse)
                .toList();
    }

    public PanelResponse getPanelById(Integer installationId, Integer id, String username) {
        Installation installation = findAccessibleInstallationOrThrow(installationId, username);

        return toPanelResponse(findPanelInInstallationOrThrow(id, installation));
    }

    @Transactional
    public PanelResponse createPanel(Integer installationId, PanelRequest request, String username) {
        Panel panel = new Panel();
        panel.setInstallation(findOwnedInstallationOrThrow(installationId, username));
        copyRequestToPanel(request, panel, username);

        return toPanelResponse(panelRepository.save(panel));
    }

    @Transactional
    public PanelResponse updatePanel(Integer installationId, Integer id, PanelRequest request, String username) {
        Installation installation = findOwnedInstallationOrThrow(installationId, username);
        Panel panel = findPanelInInstallationOrThrow(id, installation);
        copyRequestToPanel(request, panel, username);

        return toPanelResponse(panelRepository.save(panel));
    }

    @Transactional
    public void deletePanel(Integer installationId, Integer id, String username) {
        Installation installation = findOwnedInstallationOrThrow(installationId, username);

        panelRepository.delete(findPanelInInstallationOrThrow(id, installation));
    }

    private Installation findAccessibleInstallationOrThrow(Integer installationId, String username) {
        return installationRepository.findAccessibleByIdAndUsername(installationId, username)
                .orElseThrow(() -> notFound("Installation not found with id: " + installationId));
    }

    private Installation findOwnedInstallationOrThrow(Integer installationId, String username) {
        return installationRepository.findOwnedByIdAndUsername(installationId, username)
                .orElseThrow(() -> notFound("Installation not found with id: " + installationId));
    }

    private Panel findPanelInInstallationOrThrow(Integer id, Installation installation) {
        return panelRepository.findByIdAndInstallation_Id(id, installation.getId())
                .orElseThrow(() -> notFound("Panel not found with id: " + id));
    }

    private PanelType findAccessiblePanelTypeOrThrow(Integer typeId, String username) {
        return panelTypeRepository.findAccessibleByIdAndUsername(typeId, username)
                .orElseThrow(() -> notFound("Panel type not found with id: " + typeId));
    }

    private ResponseStatusException notFound(String message) {
        return new ResponseStatusException(HttpStatus.NOT_FOUND, message);
    }

    private void copyRequestToPanel(PanelRequest request, Panel panel, String username) {
        panel.setType(findAccessiblePanelTypeOrThrow(request.typeId(), username));
        panel.setAngle(request.angle());
        panel.setArea(request.area());
        panel.setOperational(request.operational());
    }

    private PanelResponse toPanelResponse(Panel panel) {
        return new PanelResponse(
                panel.getId(),
                panel.getInstallation().getId(),
                panel.getType().getId(),
                panel.getAngle(),
                panel.getArea(),
                panel.getOperational()
        );
    }
}