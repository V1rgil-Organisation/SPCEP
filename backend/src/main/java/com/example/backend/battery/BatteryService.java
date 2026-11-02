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

    public List<BatteryResponse> getAllBatteries(Integer installationId, String username) {
        Installation installation = findAccessibleInstallationOrThrow(installationId, username);

        return batteryRepository.findByInstallation_Id(installation.getId())
                .stream()
                .map(this::toBatteryResponse)
                .toList();
    }

    public BatteryResponse getBatteryById(Integer installationId, Integer id, String username) {
        Installation installation = findAccessibleInstallationOrThrow(installationId, username);

        return toBatteryResponse(findBatteryInInstallationOrThrow(id, installation));
    }

    @Transactional
    public BatteryResponse createBattery(Integer installationId, BatteryRequest request, String username) {
        Battery battery = new Battery();
        battery.setInstallation(findOwnedInstallationOrThrow(installationId, username));
        copyRequestToBattery(request, battery, username);

        return toBatteryResponse(batteryRepository.save(battery));
    }

    @Transactional
    public BatteryResponse updateBattery(Integer installationId, Integer id, BatteryRequest request, String username) {
        Installation installation = findOwnedInstallationOrThrow(installationId, username);
        Battery battery = findBatteryInInstallationOrThrow(id, installation);
        copyRequestToBattery(request, battery, username);

        return toBatteryResponse(batteryRepository.save(battery));
    }

    @Transactional
    public void deleteBattery(Integer installationId, Integer id, String username) {
        Installation installation = findOwnedInstallationOrThrow(installationId, username);

        batteryRepository.delete(findBatteryInInstallationOrThrow(id, installation));
    }

    private Installation findAccessibleInstallationOrThrow(Integer installationId, String username) {
        return installationRepository.findAccessibleByIdAndUsername(installationId, username)
                .orElseThrow(() -> notFound("Installation not found with id: " + installationId));
    }

    private Installation findOwnedInstallationOrThrow(Integer installationId, String username) {
        return installationRepository.findOwnedByIdAndUsername(installationId, username)
                .orElseThrow(() -> notFound("Installation not found with id: " + installationId));
    }

    private Battery findBatteryInInstallationOrThrow(Integer id, Installation installation) {
        return batteryRepository.findByIdAndInstallation_Id(id, installation.getId())
                .orElseThrow(() -> notFound("Battery not found with id: " + id));
    }

    private BatteryType findAccessibleBatteryTypeOrThrow(Integer typeId, String username) {
        return batteryTypeRepository.findAccessibleByIdAndUsername(typeId, username)
                .orElseThrow(() -> notFound("Battery type not found with id: " + typeId));
    }

    private ResponseStatusException notFound(String message) {
        return new ResponseStatusException(HttpStatus.NOT_FOUND, message);
    }

    private void copyRequestToBattery(BatteryRequest request, Battery battery, String username) {
        battery.setType(findAccessibleBatteryTypeOrThrow(request.typeId(), username));
        battery.setOperational(request.operational());
    }

    private BatteryResponse toBatteryResponse(Battery battery) {
        return new BatteryResponse(
                battery.getId(),
                battery.getInstallation().getId(),
                battery.getType().getId(),
                battery.getOperational()
        );
    }
}