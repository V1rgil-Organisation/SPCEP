package com.example.backend.paneltype;

import com.example.backend.panel.PanelRepository;
import com.example.backend.paneltype.dto.PanelTypeRequest;
import com.example.backend.paneltype.dto.PanelTypeResponse;
import com.example.backend.paneltype.entity.PanelType;
import com.example.backend.user.UserRepository;
import com.example.backend.user.entity.User;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class PanelTypeService {

    private final PanelTypeRepository panelTypeRepository;
    private final PanelRepository panelRepository;
    private final UserRepository userRepository;

    public PanelTypeService(
            PanelTypeRepository panelTypeRepository,
            PanelRepository panelRepository,
            UserRepository userRepository) {
        this.panelTypeRepository = panelTypeRepository;
        this.panelRepository = panelRepository;
        this.userRepository = userRepository;
    }

    public List<PanelTypeResponse> getAllPanelTypes(String username) {
        return panelTypeRepository.findAllAccessibleByUsername(username)
                .stream()
                .map(this::toPanelTypeResponse)
                .toList();
    }

    public PanelTypeResponse getPanelTypeById(Integer id, String username) {
        return toPanelTypeResponse(findAccessiblePanelTypeOrThrow(id, username));
    }

    @Transactional
    public PanelTypeResponse createPanelType(PanelTypeRequest request, String username) {
        PanelType panelType = new PanelType();
        panelType.setUser(findUserByNameOrThrow(username));
        copyRequestToPanelType(request, panelType);

        return toPanelTypeResponse(panelTypeRepository.save(panelType));
    }

    @Transactional
    public PanelTypeResponse updatePanelType(Integer id, PanelTypeRequest request, String username) {
        PanelType panelType = findOwnedPanelTypeOrThrow(id, username);
        copyRequestToPanelType(request, panelType);

        return toPanelTypeResponse(panelTypeRepository.save(panelType));
    }

    @Transactional
    public void deletePanelType(Integer id, String username) {
        PanelType panelType = findOwnedPanelTypeOrThrow(id, username);

        panelRepository.deleteAll(panelRepository.findByType_Id(id));
        panelTypeRepository.delete(panelType);
    }

    private PanelType findAccessiblePanelTypeOrThrow(Integer id, String username) {
        return panelTypeRepository.findAccessibleByIdAndUsername(id, username)
                .orElseThrow(() -> panelTypeNotFound(id));
    }

    private PanelType findOwnedPanelTypeOrThrow(Integer id, String username) {
        return panelTypeRepository.findOwnedByIdAndUsername(id, username)
                .orElseThrow(() -> panelTypeNotFound(id));
    }

    private User findUserByNameOrThrow(String username) {
        return userRepository.findByName(username)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found with name: " + username
                ));
    }

    private ResponseStatusException panelTypeNotFound(Integer id) {
        return new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Panel type not found with id: " + id
        );
    }

    private void copyRequestToPanelType(PanelTypeRequest request, PanelType panelType) {
        panelType.setName(request.name());
        panelType.setPower(request.power());
        panelType.setTemperatureCoefficient(request.temperatureCoefficient());
        panelType.setArea(request.area());
    }

    private PanelTypeResponse toPanelTypeResponse(PanelType panelType) {
        Integer ownerId = panelType.getUser() != null ? panelType.getUser().getId() : null;

        return new PanelTypeResponse(
                panelType.getId(),
                ownerId,
                panelType.getName(),
                panelType.getPower(),
                panelType.getTemperatureCoefficient(),
                panelType.getArea()
        );
    }
}