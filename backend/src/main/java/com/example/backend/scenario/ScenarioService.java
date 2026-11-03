package com.example.backend.scenario;

import com.example.backend.scenario.dto.ScenarioRequest;
import com.example.backend.scenario.dto.ScenarioResponse;
import com.example.backend.scenario.entity.Scenario;
import com.example.backend.user.UserRepository;
import com.example.backend.user.entity.User;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class ScenarioService {

    private final ScenarioRepository scenarioRepository;
    private final UserRepository userRepository;

    public ScenarioService(
            ScenarioRepository scenarioRepository,
            UserRepository userRepository
    ) {
        this.scenarioRepository = scenarioRepository;
        this.userRepository = userRepository;
    }

    public List<ScenarioResponse> getAllScenarios(String username) {
        return scenarioRepository.findAllAccessibleByUsername(username)
                .stream()
                .map(this::toScenarioResponse)
                .toList();
    }

    public ScenarioResponse getScenarioById(Integer id, String username) {
        return toScenarioResponse(findAccessibleScenarioOrThrow(id, username));
    }

    @Transactional
    public ScenarioResponse createScenario(ScenarioRequest request, String username) {
        Scenario scenario = new Scenario();
        scenario.setUser(findUserByNameOrThrow(username));
        copyRequestToScenario(request, scenario);

        return toScenarioResponse(scenarioRepository.save(scenario));
    }

    @Transactional
    public ScenarioResponse updateScenario(Integer id, ScenarioRequest request, String username) {
        Scenario scenario = findOwnedScenarioOrThrow(id, username);
        copyRequestToScenario(request, scenario);

        return toScenarioResponse(scenarioRepository.save(scenario));
    }

    @Transactional
    public void deleteScenario(Integer id, String username) {
        Scenario scenario = findOwnedScenarioOrThrow(id, username);
        scenarioRepository.delete(scenario);
    }

    private Scenario findAccessibleScenarioOrThrow(Integer id, String username) {
        return scenarioRepository.findAccessibleByIdAndUsername(id, username)
                .orElseThrow(() -> scenarioNotFound(id));
    }

    private Scenario findOwnedScenarioOrThrow(Integer id, String username) {
        return scenarioRepository.findOwnedByIdAndUsername(id, username)
                .orElseThrow(() -> scenarioNotFound(id));
    }

    private User findUserByNameOrThrow(String username) {
        return userRepository.findByName(username)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found with name: " + username
                ));
    }

    private ResponseStatusException scenarioNotFound(Integer id) {
        return new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Scenario not found with id: " + id
        );
    }

    private void copyRequestToScenario(ScenarioRequest request, Scenario scenario) {
        scenario.setName(request.name());
        scenario.setDescription(request.description());
        scenario.setDateStart(request.dateStart());
    }

    private ScenarioResponse toScenarioResponse(Scenario scenario) {
        Integer ownerId = scenario.getUser() != null ? scenario.getUser().getId() : null;

        return new ScenarioResponse(
                scenario.getId(),
                ownerId,
                scenario.getName(),
                scenario.getDescription(),
                scenario.getDateStart()
        );
    }
}
