package com.example.backend.apimeteo;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.backend.apimeteo.dto.ApiMeteoRequest;
import com.example.backend.apimeteo.dto.ApiMeteoResponse;
import com.example.backend.battery.BatteryRepository;
import com.example.backend.battery.entity.Battery;
import com.example.backend.batterytype.entity.BatteryType;
import com.example.backend.installation.InstallationRepository;
import com.example.backend.panel.PanelRepository;
import com.example.backend.panel.entity.Panel;
import com.example.backend.paneltype.entity.PanelType;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;




@Service
public class ApiMeteoService {
    
    private record MeteoHour(
        String date,
        float temperature,
        float irradiance
    ) {}

    private final PanelRepository panelRepository;
    private final BatteryRepository batteryRepository;
    private final InstallationRepository installationRepository;
    private final HttpClient httpClient = HttpClient.newHttpClient();
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final double NOCT = 45.0; // Normal Operating Cell Temperature in °C
        private final float CONSO_INACTIF = 5.0f; // Consommation en mode inactif en W

    public ApiMeteoService(
        PanelRepository panelRepository,
        BatteryRepository batteryRepository,
        InstallationRepository installationRepository
    ) {
        this.panelRepository = panelRepository;
        this.batteryRepository = batteryRepository;
        this.installationRepository = installationRepository;
    }

    public double getPowerFromPanel(double irradiance, double temperature, PanelType panelType) {
        double tempcell = temperature + (NOCT - 20)/800 * irradiance;
        double Wctemp = panelType.getPower() * (1 + panelType.getTemperatureCoefficient() * (tempcell - 25));
        return irradiance / 1000 * Wctemp;
    }

    private List<MeteoHour> getMeteoData(
            double latitude,
            double longitude,
            double tilt,
            double azimuth,
            LocalDateTime dateEnd
    ) throws IOException, InterruptedException {

        // LocalDateTime today = LocalDateTime.now(ZoneId.of("Europe/Paris"));
        LocalDateTime now = LocalDateTime.now(ZoneId.of("Europe/Paris"));

        if (dateEnd == null) {
            dateEnd = now.plusDays(7);
        }

        long days = ChronoUnit.DAYS.between(now, dateEnd) + 1;

        if (days < 1 || days > 16) {
            throw new IllegalArgumentException(
                    "La période de prévision doit être comprise entre 1 et 16 jours."
            );
        }

        String url = "https://api.open-meteo.com/v1/forecast"
                + "?latitude=" + latitude
                + "&longitude=" + longitude
                + "&hourly=temperature_2m,global_tilted_irradiance"
                + "&forecast_days=" + days
                + "&tilt=" + tilt
                + "&azimuth=" + azimuth
                + "&timezone=Europe%2FParis";

        HttpRequest httpRequest = HttpRequest.newBuilder()
                .uri(URI.create(url))
                .GET()
                .build();

        HttpResponse<String> response = httpClient.send(
                httpRequest,
                HttpResponse.BodyHandlers.ofString()
        );

        if (response.statusCode() != 200) {
            throw new IOException(
                    "Erreur Open-Meteo : HTTP " + response.statusCode()
            );
        }

        JsonNode hourly = objectMapper.readTree(response.body()).path("hourly");

        JsonNode times = hourly.path("time");
        JsonNode temperatures = hourly.path("temperature_2m");
        JsonNode irradiances = hourly.path("global_tilted_irradiance");

        List<MeteoHour> result = new ArrayList<>();

        // LocalDateTime now = LocalDateTime.now(ZoneId.of("Europe/Paris"));

        for (int i = 0; i < times.size(); i++) {

            LocalDateTime date = LocalDateTime.parse(times.get(i).asText());

            // Ne conserver que les heures futures
            if (date.isBefore(now)) {
                continue;
            }

            result.add(new MeteoHour(
                    date.toString(),
                    (float) temperatures.get(i).asDouble(),
                    (float) irradiances.get(i).asDouble()
            ));
        }

        return result;
    }

    public ApiMeteoResponse computescenario(ApiMeteoRequest request) {

        // Installation installation = installationRepository
        //         .findById(request.idInstallation())
        //         .orElseThrow(() -> new RuntimeException(
        //                 "Installation introuvable"
        //         ));

        List<Panel> panels = panelRepository.findByInstallation_Id(
                request.idInstallation()
        );

        List<Battery> batteries = batteryRepository.findByInstallation_Id(
                request.idInstallation()
        );

        List<PanelType> panelTypes = panels.stream()
                .map(Panel::getType)
                .toList();

        List<BatteryType> batteryTypes = batteries.stream()
                .map(Battery::getType)
                .toList();

        float batterysize = 0.0f;
        float totalmaxinputpower = 0.0f;

        for (BatteryType bt : batteryTypes) {
            batterysize += bt.getCapacity();
            totalmaxinputpower += bt.getMaxPowerInput();
        }

        List<MeteoHour> meteoData;

        try {
            meteoData = getMeteoData(
                    44.7725,
                    -0.6156,
                    0,
                    0,
                    LocalDateTime.parse(request.dateEnd())
            );
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new RuntimeException(
                    "Appel Open-Meteo interrompu", e
            );
        } catch (IOException e) {
            throw new RuntimeException(
                    "Erreur lors de la récupération météo", e
            );
        }

        List<String> dates = new ArrayList<>();
        List<Float> tilted_irradiances = new ArrayList<>();
        List<Float> panelpower = new ArrayList<>();
        List<Float> batterypower = new ArrayList<>();

        for (MeteoHour hour : meteoData) {

            dates.add(hour.date());
            tilted_irradiances.add(hour.irradiance());

            // Calcul de la puissance totale des panneaux.
            float totalPower = 0.0f;

            for (PanelType pt : panelTypes) {
                totalPower += (float) getPowerFromPanel(
                        hour.irradiance(),
                        hour.temperature(),
                        pt
                );
            }

            panelpower.add(totalPower);

            // Récupération de la charge précédente.
            float previousBattery = batterypower.isEmpty()
                    ? 0.0f
                    : batterypower.get(batterypower.size() - 1);

            // Limitation de la puissance d'entrée.
            float inputPower = Math.min(
                    totalPower,
                    totalmaxinputpower
            );

            // Mise à jour de la batterie.
            float newBattery = previousBattery
                    + inputPower
                    - CONSO_INACTIF; //ICI A MODIF SI ON A LA CONSO PAR PERSONNE

            newBattery = Math.max(0, newBattery);
            newBattery = Math.min(newBattery, batterysize);

            batterypower.add(newBattery);
        }

        // Réduction du nombre de points pour l'affichage.
        List<String> dates_avg = new ArrayList<>();
        List<Float> tilted_irradiances_avg = new ArrayList<>();
        List<Float> panelpower_avg = new ArrayList<>();
        List<Float> batterypower_avg = new ArrayList<>();

        int deplacement = Math.max(1, (int) Math.ceil((double) dates.size() / request.nbDot()));

        for (int i = 0; i < dates.size(); i += deplacement) {

            int endIndex = Math.min(
                    i + deplacement,
                    dates.size()
            );

            List<String> subDates = dates.subList(i, endIndex);

            String avgDate = subDates.get(subDates.size() / 2);

            float avgTiltedIrradiance = average(
                    tilted_irradiances.subList(i, endIndex)
            );

            float avgPanelPower = average(
                    panelpower.subList(i, endIndex)
            );

            float avgBatteryPower = average(
                    batterypower.subList(i, endIndex)
            );

            dates_avg.add(avgDate);
            tilted_irradiances_avg.add(avgTiltedIrradiance);
            panelpower_avg.add(avgPanelPower);
            batterypower_avg.add(avgBatteryPower);
        }

        return new ApiMeteoResponse(
                dates_avg,
                tilted_irradiances_avg,
                panelpower_avg,
                batterypower_avg
        );
    }
    private float average(List<Float> values) {
        return (float) values.stream()
                .mapToDouble(Float::doubleValue)
                .average()
                .orElse(0.0);
    }

    // public ApiMeteoResponse computescenario(ApiMeteoRequest request) {
    //     List<Panel> panels = panelRepository.findByInstallation_Id(request.idInstallation());
    //     List<Battery> batteries = batteryRepository.findByInstallation_Id(request.idInstallation());

    //     List<PanelType> panelTypes = panels.stream()
    //             .map(Panel::getType)
    //             .toList();
    //     List<BatteryType> batteryTypes = batteries.stream()
    //             .map(Battery::getType)
    //             .toList();

    //     Float batterysize = 0.0f;
    //     Float totalmaxinputpower = 0.0f;
    //     for (BatteryType bt : batteryTypes) {
    //         batterysize += bt.getCapacity();
    //         totalmaxinputpower += bt.getMaxPowerInput();
    //     }
        

    //     String cheminFichier = "csvopenmeteo/open-meteo-gradignant-2025.csv";
    //     String ligne;
    //     String separateur = ",";
    //     Boolean stop = true;
    //     Boolean end = false;

    //     List<String> dates = new ArrayList<>();
    //     List<Float> tilted_irradiances = new ArrayList<>();
    //     List<Float> panelpower = new ArrayList<>();
    //     List<Float> batterypower = new ArrayList<>();
        

    //     // Utilisation du try-with-resources pour fermer automatiquement le reader
    //     try (BufferedReader br = new BufferedReader(new FileReader(cheminFichier))) {
            
            
    //         // Itération ligne par ligne
    //         while (((ligne = br.readLine()) != null) && !end) {

    //             // Découpage de la ligne selon le séparateur
    //             String[] valeurs = ligne.split(separateur);

    //             if (stop) {
    //                 stop = !valeurs[0].equals(request.dateStart());
    //                 continue;
    //             }
                
    //             if (valeurs[0].equals(request.dateEnd())) {
    //                 end = true;
    //             }
                
    //             dates.add(valeurs[0]);
    //             tilted_irradiances.add(Float.parseFloat(valeurs[2]));
    //             panelpower.add(0.0f);
    //             batterypower.add(0.0f);
    //             for (PanelType pt : panelTypes) {
    //                 double power = getPowerFromPanel(Float.parseFloat(valeurs[2]), Float.parseFloat(valeurs[1]), pt);
    //                 panelpower.set(panelpower.size() - 1, (float) (panelpower.get(panelpower.size() - 1) + power));
    //             }

    //             float buff = batterypower.size() > 1 ? batterypower.get(batterypower.size() - 2) : 0.0f;

    //             if (panelpower.get(panelpower.size() - 1) > totalmaxinputpower) {
    //                 batterypower.set(batterypower.size() - 1, buff + totalmaxinputpower);
    //             } else {
    //                 batterypower.set(batterypower.size() - 1, buff + panelpower.get(panelpower.size() - 1));
    //             }

    //             // P -> B -> S with not P -> S
    //             double new_value = batterypower.get(batterypower.size() - 1) - CONSO_INACTIF;
    //             new_value = Math.max(0, new_value);
    //             new_value = Math.min(new_value, batterysize);
    //             batterypower.set(batterypower.size() - 1, (float) new_value);
    //         }
            
    //     } catch (IOException e) {
    //         e.printStackTrace();
    //     }

    //     List<String> dates_avg = new ArrayList<>();
    //     List<Float> tilted_irradiances_avg= new ArrayList<>();
    //     List<Float> panelpower_avg = new ArrayList<>();
    //     List<Float> batterypower_avg = new ArrayList<>();

    //     int deplacement = dates.size() / request.nbDot();

    //     if (deplacement == 0) {
    //         deplacement = 1;
    //     }

    //     for (int i = 0; i < dates.size()-deplacement; i += deplacement) {
    //         int endIndex = Math.min(i + deplacement, dates.size());
    //         List<String> subDates = dates.subList(i, endIndex);
    //         List<Float> subTiltedIrradiances = tilted_irradiances.subList(i, endIndex);
    //         List<Float> subPanelPower = panelpower.subList(i, endIndex);
    //         List<Float> subBatteryPower = batterypower.subList(i, endIndex);

    //         String avgDate = subDates.get(subDates.size() / 2);
    //         float avgTiltedIrradiance = (float) subTiltedIrradiances.stream().mapToDouble(Float::doubleValue).average().orElse(0.0);
    //         float avgPanelPower = (float) subPanelPower.stream().mapToDouble(Float::doubleValue).average().orElse(0.0);
    //         float avgBatteryPower = (float) subBatteryPower.stream().mapToDouble(Float::doubleValue).average().orElse(0.0);

    //         dates_avg.add(avgDate);
    //         tilted_irradiances_avg.add(avgTiltedIrradiance);
    //         panelpower_avg.add(avgPanelPower);
    //         batterypower_avg.add(avgBatteryPower);
    //     }

    //     return new ApiMeteoResponse(dates_avg, tilted_irradiances_avg, panelpower_avg, batterypower_avg);
    // }

}
