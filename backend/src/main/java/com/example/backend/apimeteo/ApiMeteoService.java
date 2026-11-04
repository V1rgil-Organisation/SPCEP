package com.example.backend.apimeteo;

import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.backend.apimeteo.dto.ApiMeteoRequest;
import com.example.backend.apimeteo.dto.ApiMeteoResponse;
import com.example.backend.battery.BatteryRepository;
import com.example.backend.battery.entity.Battery;
import com.example.backend.batterytype.entity.BatteryType;
import com.example.backend.panel.PanelRepository;
import com.example.backend.panel.entity.Panel;
import com.example.backend.paneltype.entity.PanelType;


@Service
public class ApiMeteoService {
    
    private final PanelRepository panelRepository;
    private final BatteryRepository batteryRepository;
    private final double NOCT = 45.0; // Normal Operating Cell Temperature in °C
    private final double CONSO_INACTIF = 5; // Consommation en mode inactif en W

    public ApiMeteoService(PanelRepository panelRepository, BatteryRepository batteryRepository) {
        this.panelRepository = panelRepository;
        this.batteryRepository = batteryRepository;
    }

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
    }
}
