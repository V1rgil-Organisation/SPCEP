package com.example.backend.scenario;

import com.example.backend.parameter.ParameterRepository;
import com.example.backend.parameter.entity.Parameter;
import com.example.backend.scenario.dto.ScenarioRequest;
import com.example.backend.scenario.dto.ScenarioResponse;
import com.example.backend.scenario.dto.ScenarioSimuRequest;
import com.example.backend.scenario.dto.ScenarioSimuResponse;
import com.example.backend.scenario.entity.Scenario;
import com.example.backend.user.UserRepository;
import com.example.backend.user.entity.User;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@Transactional(readOnly = true)
public class ScenarioService {

    private final ScenarioRepository scenarioRepository;
    private final UserRepository userRepository;
    private final ParameterRepository parameterRepository;

    public ScenarioService(
            ScenarioRepository scenarioRepository,
            UserRepository userRepository,
            ParameterRepository parameterRepository
    ) {
        this.scenarioRepository = scenarioRepository;
        this.userRepository = userRepository;
        this.parameterRepository = parameterRepository;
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

    public static double calculerGHI(
            int jour,
            double heureSolaire,
            double latitude) {

        // Vérification des paramètres
        if (jour < 0 || jour > 365) {
            throw new IllegalArgumentException("Jour invalide");}
        if (heureSolaire < 0 || heureSolaire > 24) {
            throw new IllegalArgumentException("Heure invalide");}
        if (latitude < -90 || latitude > 90) {
            throw new IllegalArgumentException("Latitude invalide");}

        // degrés -> radians
        double lat = Math.toRadians(latitude);

        // 1. Déclinaison solaire
        double n = jour + 1;

        double declinaison = Math.toRadians(
            23.45 * Math.sin(
                Math.toRadians(360.0 * (284 + n) / 365.0)
            )
        );

        // 2. Angle horaire solaire
        double angleHoraire = Math.toRadians(
            15.0 * (heureSolaire - 12.0)
        );

        // 3. Calcul du cosinus de l'angle zénithal
        double cosZenith =
            Math.sin(lat) * Math.sin(declinaison)
            + Math.cos(lat) * Math.cos(declinaison)
            * Math.cos(angleHoraire);

        // si soleil sous l'horizon
        if (cosZenith <= 0) return 0.0;

        // 4. Modèle de Haurwitz
        double ghi = 1098.0 * cosZenith
                * Math.exp(-0.059 / cosZenith);
        return ghi;
    }

    private BigDecimal getLatitudeOfUser(String username){
        User user = userRepository.findByName(username)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "User not found with name: " + username
        ));
        Parameter p = parameterRepository.findByUser_Id(user.getId());
        return p.getLatitude();
    }

    public ScenarioSimuResponse computeScenario(ScenarioSimuRequest request, String username) {

        BigDecimal latitude = getLatitudeOfUser(username);
        Optional<Scenario> scenario = scenarioRepository
        .findOwnedByIdAndUsername(request.idScenario(), username);

        if (!scenario.isPresent()){
            throw new IllegalArgumentException("scenario inexistant");}
        
        
        
        List<String> dates = new ArrayList<>();
        List<String> events = new ArrayList<>();
        List<Float> panelsPower = new ArrayList<>();
        List<Float> batteriesPower = new ArrayList<>();
        List<Float> serverConsumption = new ArrayList<>();



        return new ScenarioSimuResponse(dates, events, panelsPower, batteriesPower, serverConsumption);
    }
}
