package com.example.backend.scenario;

import com.example.backend.battery.BatteryRepository;
import com.example.backend.battery.entity.Battery;
import com.example.backend.batterytype.entity.BatteryType;
import com.example.backend.panel.PanelRepository;
import com.example.backend.panel.entity.Panel;
import com.example.backend.paneltype.entity.PanelType;
import com.example.backend.parameter.ParameterRepository;
import com.example.backend.parameter.entity.Parameter;
import com.example.backend.scenario.dto.ScenarioRequest;
import com.example.backend.scenario.dto.ScenarioResponse;
import com.example.backend.scenario.dto.ScenarioSimuRequest;
import com.example.backend.scenario.dto.ScenarioSimuResponse;
import com.example.backend.scenario.entity.Scenario;
import com.example.backend.user.UserRepository;
import com.example.backend.user.entity.User;
import com.example.backend.weather_application.entity.WeatherApplication;
import com.example.backend.period.entity.Period;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.ZoneOffset;
import java.time.Duration;
import java.util.Comparator;
import java.util.ArrayList;
import java.util.List;

@Service
@Transactional(readOnly = true)
public class ScenarioService {

    private final double NOCT = 45.0; // Normal Operating Cell Temperature in °C
    private final ScenarioRepository scenarioRepository;
    private final UserRepository userRepository;
    private final ParameterRepository parameterRepository;
    private final PanelRepository panelRepository;
    private final BatteryRepository batteryRepository;

    public ScenarioService(
            ScenarioRepository scenarioRepository,
            UserRepository userRepository,
            ParameterRepository parameterRepository,
            PanelRepository panelRepository,
            BatteryRepository batteryRepository

    ) {
        this.scenarioRepository = scenarioRepository;
        this.userRepository = userRepository;
        this.parameterRepository = parameterRepository;
        this.panelRepository = panelRepository;
        this.batteryRepository = batteryRepository;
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
                        "User not found with name: " + username));
    }

    private ResponseStatusException scenarioNotFound(Integer id) {
        return new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Scenario not found with id: " + id);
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
                scenario.getDateStart());
    }

    public static double calculerGHI(
            int jour,
            double heureSolaire,
            double latitude) {

        // Vérification des paramètres
        if (jour < 0 || jour > 365) {
            throw new IllegalArgumentException("Jour invalide");
        }
        if (heureSolaire < 0 || heureSolaire > 24) {
            throw new IllegalArgumentException("Heure invalide");
        }
        if (latitude < -90 || latitude > 90) {
            throw new IllegalArgumentException("Latitude invalide");
        }

        // degrés -> radians
        double lat = Math.toRadians(latitude);

        // Déclinaison solaire
        double n = jour + 1;

        double declinaison = Math.toRadians(
                23.45 * Math.sin(
                        Math.toRadians(360.0 * (284 + n) / 365.0)));

        // Angle horaire solaire
        double angleHoraire = Math.toRadians(
                15.0 * (heureSolaire - 12.0));

        // Calcul du cosinus de l'angle zénithal
        double cosZenith = Math.sin(lat) * Math.sin(declinaison)
                + Math.cos(lat) * Math.cos(declinaison)
                        * Math.cos(angleHoraire);

        // si soleil sous l'horizon
        if (cosZenith <= 0)
            return 0.0;

        // Modèle de Haurwitz
        double ghi = 1098.0 * cosZenith
                * Math.exp(-0.059 / cosZenith);
        return ghi;
    }

    private BigDecimal getLatitudeOfUser(String username) {
        User user = userRepository.findByName(username)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found with name: " + username));
        Parameter p = parameterRepository.findByUser_Id(user.getId());
        return p.getLatitude();
    }

    private double fCloud(Period p) {
        double fCloud = 0.0;
        int weight = 0;
        for (WeatherApplication wA : p.getWeatherApplications()) {
            fCloud += wA.getWeather().getFcloud() * wA.getWeatherWeight();
            weight += wA.getWeatherWeight();
        }
        return fCloud / weight;
    }

    public double getPowerFromPanel(double irradiance, double temperature, PanelType panelType, Period period) {
        double tempcell = temperature + (NOCT - 20) / 800 * irradiance;
        double Wctemp = panelType.getPower() * (1 + panelType.getTemperatureCoefficient() * (tempcell - 25));

        return (irradiance * fCloud(period)) / 1000 * Wctemp;
    }

    private String getDominantWeatherName(Period period) {
        return period.getWeatherApplications().stream()
                .max(Comparator.comparingInt(
                        WeatherApplication::getWeatherWeight))
                .map(application -> application.getWeather().getName())
                .orElse("inconnu");
    }

    public ScenarioSimuResponse computeScenario(ScenarioSimuRequest request, String username) {
        Scenario scenario = findOwnedScenarioOrThrow(request.idScenario(), username);
        double latitude = getLatitudeOfUser(username).doubleValue();

        List<Period> periods = scenario.getPeriods().stream()
                .sorted(Comparator.comparing(Period::getDateEnd))
                .toList();
        if (periods.isEmpty()) {
            throw new IllegalArgumentException("Le scénario ne contient aucune période.");
        }
        Instant scenarioEnd = periods.get(periods.size() - 1).getDateEnd();
        Instant simulationStart = scenario.getDateStart();

        Instant requestedStart = request.dateStart() != null ? request.dateStart() : simulationStart;
        Instant requestedEnd = request.dateEnd() != null ? request.dateEnd() : scenarioEnd;
        if (requestedEnd.isAfter(scenarioEnd)) {
            throw new IllegalArgumentException(
                    "La date de fin demandée dépasse la dernière période du scénario.");
        }

        if (requestedStart.isBefore(simulationStart)) {
            throw new IllegalArgumentException(
                    "La date de début demandée ne peut pas être antérieure au début du scénario.");
        }

        if (requestedEnd.isBefore(requestedStart)) {
            throw new IllegalArgumentException(
                    "La date de fin doit être postérieure à la date de début.");
        }

        // la date de début doit correspondre à un pas horaire.
        Duration offset = Duration.between(simulationStart, requestedStart);
        if (offset.getNano() != 0 || offset.getSeconds() % 3600 != 0) {
            throw new IllegalArgumentException(
                    "La date de début doit être alignée sur un pas horaire du scénario.");
        }

        // Récup matériel
        List<PanelType> panelTypes = panelRepository
                .findByInstallation_Id(request.idInstallation())
                .stream()
                .map(Panel::getType)
                .toList();

        List<BatteryType> batteryTypes = batteryRepository
                .findByInstallation_Id(request.idInstallation())
                .stream()
                .map(Battery::getType)
                .toList();
        double batteryCapacity = batteryTypes.stream()
                .mapToDouble(BatteryType::getCapacity)
                .sum();
        double totalMaxInputPower = batteryTypes.stream()
                .mapToDouble(BatteryType::getMaxPowerInput)
                .sum();

        List<Instant> dates = new ArrayList<>();
        List<String> events = new ArrayList<>();
        List<Float> panelsPower = new ArrayList<>();
        List<Float> batteriesPower = new ArrayList<>();
        List<Float> serverConsumptions = new ArrayList<>();

        Instant dateNow = simulationStart;

        double batteryLevel = 0.0;
        int periodIndex = 0;
        Period currentPeriod = periods.get(periodIndex);
        String currentWeatherName = getDominantWeatherName(currentPeriod);

        double baseConsumption = request.serverBaseConsumption();
        double consumptionPerPerson = request.consumptionPerPerson();

        // Simulation horaire
        while (!dateNow.isAfter(requestedEnd)) {

            // Passage à la période suivante si nécessaire
            while (periodIndex < periods.size() - 1
                    && dateNow.isAfter(currentPeriod.getDateEnd())) {

                periodIndex++;
                currentPeriod = periods.get(periodIndex);
                currentWeatherName = getDominantWeatherName(currentPeriod);
            }

            if (dateNow.isAfter(currentPeriod.getDateEnd())) {
                throw new IllegalArgumentException(
                        "Aucune période ne couvre la date : " + dateNow);
            }

            var utcDate = dateNow.atZone(ZoneOffset.UTC);
            int day = utcDate.getDayOfYear() - 1;
            double hour = utcDate.getHour();
            double irradiance = calculerGHI(day, hour, latitude);

            double panelPower = 0.0;
            for (PanelType panelType : panelTypes) {
                panelPower += getPowerFromPanel(
                        irradiance,
                        currentPeriod.getTemperature(),
                        panelType,
                        currentPeriod);
            }

            double energyToAdd = Math.min(panelPower, totalMaxInputPower);
            double availableEnergy = batteryLevel + energyToAdd;
            double requestedConsumption = baseConsumption
                    + consumptionPerPerson * currentPeriod.getNbConnections();
            double actualConsumption = Math.min(
                    requestedConsumption,
                    availableEnergy);

            batteryLevel = availableEnergy - actualConsumption;
            batteryLevel = Math.max(0.0, batteryLevel);
            batteryLevel = Math.min(batteryLevel, batteryCapacity);

            if (!dateNow.isBefore(requestedStart)) {
                dates.add(dateNow);
                events.add(irradiance <= 10 ? "nuit" : currentWeatherName);

                panelsPower.add((float) panelPower);
                batteriesPower.add((float) batteryLevel);
                serverConsumptions.add((float) actualConsumption);
            }

            dateNow = dateNow.plusSeconds(3600);
        }

        for (int i = 0; i < batteriesPower.size(); i++) {
            batteriesPower.set(i, (float) (batteriesPower.get(i) / batteryCapacity * 100));
        }

        return avgResult(request.nbDot(),
                dates,
                events,
                panelsPower,
                batteriesPower,
                serverConsumptions);

    }

    private ScenarioSimuResponse avgResult(int dotWanted, List<Instant> dates,
            List<String> events, List<Float> panelsPower,
            List<Float> batteriesPower, List<Float> serverConsumptions) {

        List<Instant> datesAvg = new ArrayList<>();
        List<String> eventsAvg = new ArrayList<>();
        List<Float> panelsPowerAvg = new ArrayList<>();
        List<Float> batteriesPowerAvg = new ArrayList<>();
        List<Float> serverConsumptionsAvg = new ArrayList<>();

        int nbPoints = dates.size();
        int nbDots = Math.min(dotWanted, nbPoints);

        for (int dot = 0; dot < nbDots; dot++) {
            int startIndex = dot * nbPoints / nbDots;
            int endIndex = (dot + 1) * nbPoints / nbDots;

            int middleIndex = startIndex + (endIndex - startIndex) / 2;

            datesAvg.add(dates.get(middleIndex));
            eventsAvg.add(
                    getNearestNonNightEvent(events, middleIndex, startIndex, endIndex));

            // Calcul des moyennes
            double panelSum = 0;
            double batterySum = 0;
            double consumptionSum = 0;

            for (int i = startIndex; i < endIndex; i++) {
                panelSum += panelsPower.get(i);
                batterySum += batteriesPower.get(i);
                consumptionSum += serverConsumptions.get(i);
            }

            int groupSize = endIndex - startIndex;

            panelsPowerAvg.add((float) (panelSum / groupSize));
            batteriesPowerAvg.add((float) (batterySum / groupSize));
            serverConsumptionsAvg.add((float) (consumptionSum / groupSize));
        }
        return new ScenarioSimuResponse(
                datesAvg,
                eventsAvg,
                panelsPowerAvg,
                batteriesPowerAvg,
                serverConsumptionsAvg);
    }

    private String getNearestNonNightEvent(
            List<String> events,
            int targetIndex,
            int startIndex,
            int endIndex) {

        int maxDistance = Math.max(
                targetIndex - startIndex,
                endIndex - 1 - targetIndex);

        for (int distance = 0; distance <= maxDistance; distance++) {

            // Recherche vers le passé
            int previousIndex = targetIndex - distance;

            if (previousIndex >= startIndex) {
                String event = events.get(previousIndex);

                if (isNonNightEvent(event)) {
                    return event;
                }
            }

            // Recherche vers le futur
            if (distance > 0) {

                int nextIndex = targetIndex + distance;

                if (nextIndex < endIndex) {
                    String event = events.get(nextIndex);

                    if (isNonNightEvent(event)) {
                        return event;
                    }
                }
            }
        }

        return "nuit";
    }

    private boolean isNonNightEvent(String event) {
        return event != null
                && !event.isBlank()
                && !"nuit".equalsIgnoreCase(event.trim());
    }
}
