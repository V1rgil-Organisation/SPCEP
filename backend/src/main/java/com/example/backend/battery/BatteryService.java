package com.example.backend.battery;

import com.example.backend.battery.dto.BatteryRequest;
import com.example.backend.battery.dto.BatteryResponse;
import com.example.backend.battery.entity.Battery;
import com.example.backend.batterytype.BatteryTypeRepository;
import com.example.backend.batterytype.entity.BatteryType;
import com.example.backend.installation.InstallationRepository;
import com.example.backend.installation.entity.Installation;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class BatteryService {

    private final BatteryRepository batteryRepository;
    private final InstallationRepository installationRepository;
    private final BatteryTypeRepository batteryTypeRepository;

    public BatteryService(
            BatteryRepository batteryRepository,
            InstallationRepository installationRepository,
            BatteryTypeRepository batteryTypeRepository
    ) {
        this.batteryRepository = batteryRepository;
        this.installationRepository = installationRepository;
        this.batteryTypeRepository = batteryTypeRepository;
    }

    public List<BatteryResponse> getAllBatteries() {
        return batteryRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public BatteryResponse getBatteryById(Integer id) {
        return toResponse(findBatteryById(id));
    }

    @Transactional
    public BatteryResponse createBattery(BatteryRequest request) {
        Installation installation = installationRepository
                .findById(request.installationId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Installation not found with id: "
                                + request.installationId()
                ));

        BatteryType type = batteryTypeRepository
                .findById(request.typeId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Battery type not found with id: "
                                + request.typeId()
                ));

        Battery battery = new Battery();
        battery.setInstallation(installation);
        battery.setType(type);
        battery.setOperational(request.operational());

        return toResponse(batteryRepository.save(battery));
    }

    @Transactional
    public BatteryResponse updateBattery(
            Integer id,
            BatteryRequest request
    ) {
        Battery battery = findBatteryById(id);

        Installation installation = installationRepository
                .findById(request.installationId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Installation not found with id: "
                                + request.installationId()
                ));

        BatteryType type = batteryTypeRepository
                .findById(request.typeId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Battery type not found with id: "
                                + request.typeId()
                ));

        battery.setInstallation(installation);
        battery.setType(type);
        battery.setOperational(request.operational());

        return toResponse(batteryRepository.save(battery));
    }

    @Transactional
    public void deleteBattery(Integer id) {
        Battery battery = findBatteryById(id);
        batteryRepository.delete(battery);
    }

    private Battery findBatteryById(Integer id) {
        return batteryRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Battery not found with id: " + id
                ));
    }

    private BatteryResponse toResponse(Battery battery) {
        return new BatteryResponse(
                battery.getId(),
                battery.getInstallation().getId(),
                battery.getType().getId(),
                battery.getOperational()
        );
    }
}