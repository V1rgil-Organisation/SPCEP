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
import com.example.backend.period.entity.Period;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.Set;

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
        Optional<Scenario> opScenario = scenarioRepository
        .findOwnedByIdAndUsername(request.idScenario(), username);

        if (!opScenario.isPresent()){
            throw new IllegalArgumentException("scenario inexistant");}
        Scenario scenario = opScenario.get();

        List<Period> ps = new ArrayList<>(scenario.getPeriods());
        ps.sort( (a, b) -> {return a.getDateEnd().isBefore(b.getDateEnd()) ? -1 : 0;});
        Instant dateStart = scenario.getDateStart();
        Instant dateEnd = ps.getLast().getDateEnd();

        int pInt = 0;
        Period p = ps.get(pInt);
        Instant dateNow = (Instant) dateStart;

        List<Instant> dates = new ArrayList<>();
        List<String> events = new ArrayList<>();
        List<Float> panelsPower = new ArrayList<>();
        List<Float> batteriesPower = new ArrayList<>();
        List<Float> serverConsumption = new ArrayList<>();

        while (dateNow.isBefore(dateEnd)) {
            if (dateNow.isAfter(p.getDateEnd())){
                pInt ++;
                p = ps.get(pInt);
            }
            dates.add(dateNow);

            int day = dateNow.atZone(ZoneOffset.UTC).getDayOfYear();
            int heureSol = dateNow.atZone(ZoneOffset.UTC).getHour();
            double power = ScenarioService.calculerGHI(day, heureSol, latitude.doubleValue());

            if (power <= 10){ //nuit
                events.add("night");
            }else{
                events.add("waiting for main");
            }

            dateNow = dateNow.plusSeconds(3600);
        }

        return new ScenarioSimuResponse(dates, events, panelsPower, batteriesPower, serverConsumption);
    }

    /*
    public double getPowerFromPanel(double irradiance, double temperature, PanelType panelType) {
        double tempcell = temperature + (NOCT - 20)/800 * irradiance;
        double Wctemp = panelType.getPower() * (1 + panelType.getTemperatureCoefficient() * (tempcell - 25));
        return irradiance / 1000 * Wctemp;
    }

    public ApiMeteoResponse computescenario(ApiMeteoRequest request) {
        List<Panel> panels = panelRepository.findByInstallation_Id(request.idInstallation());
        List<Battery> batteries = batteryRepository.findByInstallation_Id(request.idInstallation());

        List<PanelType> panelTypes = panels.stream()
                .map(Panel::getType)
                .toList();
        List<BatteryType> batteryTypes = batteries.stream()
                .map(Battery::getType)
                .toList();

        Float batterysize = 0.0f;
        Float totalmaxinputpower = 0.0f;
        for (BatteryType bt : batteryTypes) {
            batterysize += bt.getCapacity();
            totalmaxinputpower += bt.getMaxPowerInput();
        }
        

        String cheminFichier = "csvopenmeteo/open-meteo-gradignant-2025.csv";
        String ligne;
        String separateur = ",";
        Boolean stop = true;
        Boolean end = false;

        List<String> dates = new ArrayList<>();
        List<Float> tilted_irradiances = new ArrayList<>();
        List<Float> panelpower = new ArrayList<>();
        List<Float> batterypower = new ArrayList<>();
        

        // Utilisation du try-with-resources pour fermer automatiquement le reader
        try (BufferedReader br = new BufferedReader(new FileReader(cheminFichier))) {
            
            
            // Itération ligne par ligne
            while (((ligne = br.readLine()) != null) && !end) {

                // Découpage de la ligne selon le séparateur
                String[] valeurs = ligne.split(separateur);

                if (stop) {
                    stop = !valeurs[0].equals(request.dateStart());
                    continue;
                }
                
                if (valeurs[0].equals(request.dateEnd())) {
                    end = true;
                }
                
                dates.add(valeurs[0]);
                tilted_irradiances.add(Float.parseFloat(valeurs[2]));
                panelpower.add(0.0f);
                batterypower.add(0.0f);
                for (PanelType pt : panelTypes) {
                    double power = getPowerFromPanel(Float.parseFloat(valeurs[2]), Float.parseFloat(valeurs[1]), pt);
                    panelpower.set(panelpower.size() - 1, (float) (panelpower.get(panelpower.size() - 1) + power));
                }

                float buff = batterypower.size() > 1 ? batterypower.get(batterypower.size() - 2) : 0.0f;

                if (panelpower.get(panelpower.size() - 1) > totalmaxinputpower) {
                    batterypower.set(batterypower.size() - 1, buff + totalmaxinputpower);
                } else {
                    batterypower.set(batterypower.size() - 1, buff + panelpower.get(panelpower.size() - 1));
                }

                // P -> B -> S with not P -> S
                double new_value = batterypower.get(batterypower.size() - 1) - CONSO_INACTIF;
                new_value = Math.max(0, new_value);
                new_value = Math.min(new_value, batterysize);
                batterypower.set(batterypower.size() - 1, (float) new_value);
            }
            
        } catch (IOException e) {
            e.printStackTrace();
        }

        List<String> dates_avg = new ArrayList<>();
        List<Float> tilted_irradiances_avg= new ArrayList<>();
        List<Float> panelpower_avg = new ArrayList<>();
        List<Float> batterypower_avg = new ArrayList<>();

        int deplacement = dates.size() / request.nbDot();

        if (deplacement == 0) {
            deplacement = 1;
        }

        for (int i = 0; i < dates.size()-deplacement; i += deplacement) {
            int endIndex = Math.min(i + deplacement, dates.size());
            List<String> subDates = dates.subList(i, endIndex);
            List<Float> subTiltedIrradiances = tilted_irradiances.subList(i, endIndex);
            List<Float> subPanelPower = panelpower.subList(i, endIndex);
            List<Float> subBatteryPower = batterypower.subList(i, endIndex);

            String avgDate = subDates.get(subDates.size() / 2);
            float avgTiltedIrradiance = (float) subTiltedIrradiances.stream().mapToDouble(Float::doubleValue).average().orElse(0.0);
            float avgPanelPower = (float) subPanelPower.stream().mapToDouble(Float::doubleValue).average().orElse(0.0);
            float avgBatteryPower = (float) subBatteryPower.stream().mapToDouble(Float::doubleValue).average().orElse(0.0);

            dates_avg.add(avgDate);
            tilted_irradiances_avg.add(avgTiltedIrradiance);
            panelpower_avg.add(avgPanelPower);
            batterypower_avg.add(avgBatteryPower);
        }

        return new ApiMeteoResponse(dates_avg, tilted_irradiances_avg, panelpower_avg, batterypower_avg);
    } */
}
