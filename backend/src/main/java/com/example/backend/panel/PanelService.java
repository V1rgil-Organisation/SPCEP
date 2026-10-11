package com.example.backend.panel;

import com.example.backend.installation.entity.Installation;
import com.example.backend.installation.InstallationRepository;
import com.example.backend.panel.dto.PanelRequest;
import com.example.backend.panel.dto.PanelResponse;
import com.example.backend.panel.entity.Panel;
import com.example.backend.paneltype.entity.PanelType;
import com.example.backend.paneltype.PanelTypeRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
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

    @Transactional(readOnly = true)
    public List<PanelResponse> getAllPanels() {
        return panelRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public PanelResponse getPanelById(Integer id) {
        Panel panel = panelRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Panel not found with id: " + id
                ));

        return toResponse(panel);
    }

    @Transactional
    public PanelResponse createPanel(PanelRequest request) {
        Panel panel = new Panel();
        applyRequest(panel, request);
        Panel savedPanel = panelRepository.save(panel);
        return toResponse(savedPanel);
    }

    @Transactional
    public PanelResponse updatePanel(Integer id, PanelRequest request) {
        Panel panel = panelRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Panel not found with id: " + id
                ));

        applyRequest(panel, request);
        Panel updatedPanel = panelRepository.save(panel);
        return toResponse(updatedPanel);
    }

    @Transactional
    public void deletePanel(Integer id) {
        if (!panelRepository.existsById(id)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Panel not found with id: " + id
            );
        }

        panelRepository.deleteById(id);
    }

    private void applyRequest(Panel panel, PanelRequest request) {
        Installation installation =
                installationRepository.findById(request.installationId())
                        .orElseThrow(() -> new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Installation not found with id: "
                                        + request.installationId()
                        ));

        PanelType type =
                panelTypeRepository.findById(request.typeId())
                        .orElseThrow(() -> new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Panel type not found with id: "
                                        + request.typeId()
                        ));

        panel.setInstallation(installation);
        panel.setType(type);
        panel.setAngle(request.angle());
        panel.setArea(request.area());
        panel.setOperational(request.operational());
    }

    private PanelResponse toResponse(Panel panel) {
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