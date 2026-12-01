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

    public double getPowerFromPanel(
            double irradiance,
            double temperature,
            PanelType panelType,
            Period period) {

        return getPowerFromPanel(
                irradiance, temperature, panelType, fCloud(period));
    }

    private double getPowerFromPanel(
            double irradiance,
            double temperature,
            PanelType panelType,
            double cloudFactor) {

        double cellTemperature = temperature + (NOCT - 20) / 800 * irradiance;

        double correctedPower = panelType.getPower()
                * (1 + panelType.getTemperatureCoefficient() * (cellTemperature - 25));

        return irradiance * cloudFactor / 1000 * correctedPower;
    }

    private String getDominantWeatherName(Period period) {
        return period.getWeatherApplications().stream()
                .filter(wa -> wa.getWeather() != null
                        && wa.getWeather().getName() != null)
                .sorted(Comparator.comparingInt(
                                WeatherApplication::getWeatherWeight).reversed()
                                .thenComparing(
                                        wa -> wa.getWeather().getName(),
                                        String.CASE_INSENSITIVE_ORDER))
                .map(wa -> wa.getWeather().getName())
                .findFirst()
                .orElse("inconnu");
    }

    private void chargeBatteries(
            List<BatteryType> batteryTypes,
            double[] levels,
            double energy) {

        final double EPS = 1e-9;
        int n = batteryTypes.size();

        if (n == 0 || energy <= EPS)
            return;

        double[] input = new double[n];
        double[] room = new double[n];
        List<Integer> order = new ArrayList<>();

        double totalRoom = 0;
        double totalInput = 0;

        for (int i = 0; i < n; i++) {
            BatteryType bt = batteryTypes.get(i);

            input[i] = Math.max(0, bt.getMaxPowerInput());
            room[i] = Math.min(
                    Math.max(0, bt.getCapacity() - levels[i]),
                    input[i]);

            if (room[i] > EPS && input[i] > EPS) {
                order.add(i);
                totalRoom += room[i];
                totalInput += input[i];
            }
        }

        double remaining = Math.min(energy, totalRoom);

        if (remaining <= EPS)
            return;

        // Les batteries qui saturent le plus rapidement passent en premier.
        order.sort(Comparator.comparingDouble(i -> room[i] / input[i]));

        for (int pos = 0; pos < order.size(); pos++) {
            int i = order.get(pos);

            double share = remaining * input[i] / totalInput;

            if (share > room[i] + EPS) {
                levels[i] += room[i];
                remaining -= room[i];
                totalInput -= input[i];
                continue;
            }

            // Répartition finale proportionnelle.
            double ratio = remaining / totalInput;
            for (int j = pos; j < order.size(); j++) {
                int index = order.get(j);
                levels[index] += Math.min(room[index], ratio * input[index]);
            }
            break;
        }
    }

    private double dischargeBatteries(
            double[] efficiencies,
            double[] levels,
            double requestedOutput) {

        double remaining = requestedOutput;
        double delivered = 0.0;

        for (int i = 0; i < levels.length && remaining > 1e-9; i++) {

            double efficiency = efficiencies[i];

            if (efficiency <= 0 || levels[i] <= 0)
                continue;

            double energyTaken = Math.min(
                    levels[i],
                    remaining / efficiency);

            levels[i] -= energyTaken;

            double output = energyTaken * efficiency;

            delivered += output;
            remaining -= output;
        }

        return delivered;
    }

    public ScenarioSimuResponse computeScenario(
            ScenarioSimuRequest request,
            String username) {

        Scenario scenario = findAccessibleScenarioOrThrow(request.idScenario(), username);

        double latitude = getLatitudeOfUser(username).doubleValue();

        // Périodes
        List<Period> periods = scenario.getPeriods().stream()
                .sorted(Comparator.comparing(Period::getDateEnd))
                .toList();

        if (periods.isEmpty()) {
            throw new IllegalArgumentException("Le scénario ne contient aucune période.");
        }

        Instant simulationStart = scenario.getDateStart();
        Instant scenarioEnd = periods.get(periods.size() - 1).getDateEnd();

        Instant requestedStart = request.dateStart() != null
                ? request.dateStart()
                : simulationStart;

        Instant requestedEnd = request.dateEnd() != null
                ? request.dateEnd()
                : scenarioEnd;

        if (requestedStart.isBefore(simulationStart)
                || requestedEnd.isAfter(scenarioEnd)
                || requestedEnd.isBefore(requestedStart)) {
            throw new IllegalArgumentException("Intervalle de dates invalide.");
        }

        Duration offset = Duration.between(simulationStart, requestedStart);

        if (offset.getNano() != 0 || offset.getSeconds() % 3600 != 0) {
            throw new IllegalArgumentException(
                    "La date de début doit être alignée sur un pas horaire.");
        }

        // Matériel fonctionnel
        List<PanelType> panelTypes = panelRepository
                .findByInstallation_Id(request.idInstallation())
                .stream()
                .map(Panel::getType)
                .toList();

        List<BatteryType> batteryTypes = batteryRepository
                .findByInstallation_Id(request.idInstallation())
                .stream()
                .map(Battery::getType)
                .sorted(Comparator.comparingDouble(BatteryType::getEfficiency).reversed())
                .toList();

        double batteryCapacity = batteryTypes.stream()
                .mapToDouble(BatteryType::getCapacity)
                .sum();

        // Rendements convertis une seule fois
        double[] efficiencies = batteryTypes.stream()
                .mapToDouble(BatteryType::getEfficiency)
                .toArray();

        for (double efficiency : efficiencies) {
            if (!Double.isFinite(efficiency) || efficiency < 0 || efficiency > 1) {
                throw new IllegalArgumentException(
                        "Le rendement doit être compris entre 0 et 1.");
            }
        }

        // Niveau individuel des batteries
        double[] batteryLevels = new double[batteryTypes.size()];

        // Résultats
        List<Instant> dates = new ArrayList<>();
        List<String> events = new ArrayList<>();
        List<Float> panelsPower = new ArrayList<>();
        List<Float> batteriesPower = new ArrayList<>();
        List<Float> serverConsumptions = new ArrayList<>();
        List<Float> serverConsumptionsWanted = new ArrayList<>();

        // Paramètres
        double baseConsumption = request.serverBaseConsumption();
        double consumptionPerPerson = request.consumptionPerPerson();

        // État de la simulation
        Instant dateNow = simulationStart;

        int periodIndex = 0;
        Period currentPeriod = periods.get(periodIndex);

        String weatherName = getDominantWeatherName(currentPeriod);
        double cloudFactor = fCloud(currentPeriod);

        // Simulation horaire
        while (!dateNow.isAfter(requestedEnd)) {

            // Changement de période
            if (periodIndex < periods.size() - 1
                    && dateNow.isAfter(currentPeriod.getDateEnd())) {

                currentPeriod = periods.get(++periodIndex);

                weatherName = getDominantWeatherName(currentPeriod);
                System.out.println(weatherName);
                cloudFactor = fCloud(currentPeriod);
            }

            if (dateNow.isAfter(currentPeriod.getDateEnd())) {
                throw new IllegalArgumentException(
                        "Aucune période ne couvre la date : " + dateNow);
            }

            // Irradiance solaire
            var utcDate = dateNow.atZone(ZoneOffset.UTC);

            double irradiance = calculerGHI(
                    utcDate.getDayOfYear() - 1,
                    utcDate.getHour(),
                    latitude);

            // Production photovoltaïque
            double panelPower = 0;

            for (PanelType type : panelTypes) {
                panelPower += getPowerFromPanel(
                        irradiance,
                        currentPeriod.getTemperature(),
                        type,
                        cloudFactor);
            }

            double solarEnergy = Math.max(0, panelPower);

            // Consommation demandée
            double requestedConsumption = Math.max(
                    0,
                    baseConsumption
                            + consumptionPerPerson * currentPeriod.getNbConnections());

            // Utilisation directe du solaire
            double solarUsed = Math.min(requestedConsumption, solarEnergy);

            // Chargement avec le surplus
            chargeBatteries(
                    batteryTypes,
                    batteryLevels,
                    solarEnergy - solarUsed);

            // Déchargement pour compléter l'énergie manquante
            double batteryDelivered = dischargeBatteries(
                    efficiencies,
                    batteryLevels,
                    requestedConsumption - solarUsed);

            double actualConsumption = solarUsed + batteryDelivered;

            // Pourcentage global de charge
            double batteryLevel = 0;

            for (double level : batteryLevels) {
                batteryLevel += level;
            }

            double batteryPercentage = batteryCapacity > 0
                    ? 100.0 * batteryLevel / batteryCapacity
                    : 0.0;

            // Enregistrement à partir de la date demandée
            if (!dateNow.isBefore(requestedStart)) {

                dates.add(dateNow);

                events.add(irradiance <= 10 ? "nuit" : weatherName);

                panelsPower.add((float) panelPower);
                batteriesPower.add((float) batteryPercentage);
                serverConsumptions.add((float) actualConsumption);
                serverConsumptionsWanted.add((float) requestedConsumption);
            }

            dateNow = dateNow.plusSeconds(3600);
        }

        return avgResult(
                request.nbDot(),
                dates,
                events,
                panelsPower,
                batteriesPower,
                serverConsumptions,
                serverConsumptionsWanted);
    }

    private ScenarioSimuResponse avgResult(
            int dotWanted,
            List<Instant> dates,
            List<String> events,
            List<Float> panelsPower,
            List<Float> batteriesPower,
            List<Float> serverConsumptions,
            List<Float> serverConsumptionsWanted) {

        if (dotWanted <= 0) {
            throw new IllegalArgumentException("nbDot doit être positif.");
        }

        int n = dates.size();
        int dots = Math.min(dotWanted, n);

        List<Instant> datesAvg = new ArrayList<>(dots);
        List<String> eventsAvg = new ArrayList<>(dots);
        List<Float> panelsAvg = new ArrayList<>(dots);
        List<Float> batteriesAvg = new ArrayList<>(dots);
        List<Float> consumptionsAvg = new ArrayList<>(dots);
        List<Float> consumptionsWantedAvg = new ArrayList<>(dots);

        int start = 0;

        for (int dot = 0; dot < dots; dot++) {

            // Indice représentatif régulièrement espacé
            int target = dots == 1
                    ? (n - 1) / 2
                    : (int) Math.round((double) dot * (n - 1) / (dots - 1));

            // Fin du groupe : milieu entre deux points représentatifs
            int end = dot == dots - 1
                    ? n
                    : (target + (int) Math.round(
                            (double) (dot + 1) * (n - 1) / (dots - 1)) + 1) / 2;

            datesAvg.add(dates.get(target));

            eventsAvg.add(
                    getNearestNonNightEvent(events, target, start, end));

            double panelSum = 0;
            double batterySum = 0;
            double consumptionSum = 0;
            double consumptionsWantedSum = 0;

            for (int i = start; i < end; i++) {
                panelSum += panelsPower.get(i);
                batterySum += batteriesPower.get(i);
                consumptionSum += serverConsumptions.get(i);
                consumptionsWantedSum += serverConsumptionsWanted.get(i);
            }

            int size = end - start;

            panelsAvg.add((float) (panelSum / size));
            batteriesAvg.add((float) (batterySum / size));
            consumptionsAvg.add((float) (consumptionSum / size));
            consumptionsWantedAvg.add((float) (consumptionsWantedSum / size));

            start = end;
        }

        return new ScenarioSimuResponse(
                datesAvg,
                eventsAvg,
                panelsAvg,
                batteriesAvg,
                consumptionsAvg,
                consumptionsWantedAvg);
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
