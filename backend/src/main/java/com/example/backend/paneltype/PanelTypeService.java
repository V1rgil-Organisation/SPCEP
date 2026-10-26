package com.example.backend.paneltype;

import com.example.backend.panel.PanelRepository;
import com.example.backend.panel.entity.Panel;
import com.example.backend.paneltype.dto.PanelTypeRequest;
import com.example.backend.paneltype.dto.PanelTypeResponse;
import com.example.backend.paneltype.entity.PanelType;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class PanelTypeService {

    private final PanelTypeRepository panelTypeRepository;
    private final PanelRepository panelRepository;

    public PanelTypeService(PanelTypeRepository panelTypeRepository, PanelRepository panelRepository) {
        this.panelTypeRepository = panelTypeRepository;
        this.panelRepository = panelRepository;
    }

    @Transactional(readOnly = true)
    public List<PanelTypeResponse> getAllPanelTypes() {
        return panelTypeRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public PanelTypeResponse getPanelTypeById(Integer id) {
        PanelType panelType = findPanelTypeById(id);
        return toResponse(panelType);
    }

    @Transactional
    public PanelTypeResponse createPanelType(PanelTypeRequest request) {
        PanelType panelType = new PanelType();
        applyRequest(panelType, request);
        PanelType savedPanelType = panelTypeRepository.save(panelType);
        return toResponse(savedPanelType);
    }

    @Transactional
    public PanelTypeResponse updatePanelType(Integer id, PanelTypeRequest request) {
        PanelType panelType = findPanelTypeById(id);
        applyRequest(panelType, request);
        PanelType updatedPanelType = panelTypeRepository.save(panelType);
        return toResponse(updatedPanelType);
    }

    @Transactional
    public void deletePanelType(Integer id) {
        PanelType panelType = findPanelTypeById(id);
        List<Panel> panelsForPanelType = panelRepository.findByType_Id(id);
        panelRepository.deleteAll(panelsForPanelType);
        panelTypeRepository.delete(panelType);
    }

    private PanelType findPanelTypeById(Integer id) {
        return panelTypeRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Panel type not found with id: " + id
                ));
    }

    private void applyRequest(PanelType panelType, PanelTypeRequest request) {
        panelType.setName(request.name());
        panelType.setPower(request.power());
        panelType.setEfficiency(request.efficiency());
    }

    private PanelTypeResponse toResponse(PanelType panelType) {
        return new PanelTypeResponse(
                panelType.getId(),
                panelType.getName(),
                panelType.getPower(),
                panelType.getEfficiency()
        );
    }
}