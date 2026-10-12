package com.example.backend.batterytype;

import com.example.backend.battery.BatteryRepository;
import com.example.backend.batterytype.dto.BatteryTypeRequest;
import com.example.backend.batterytype.dto.BatteryTypeResponse;
import com.example.backend.batterytype.entity.BatteryType;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class BatteryTypeService {

    private final BatteryTypeRepository batteryTypeRepository;
    private final BatteryRepository batteryRepository;

    public BatteryTypeService(
            BatteryTypeRepository batteryTypeRepository,
            BatteryRepository batteryRepository
    ) {
        this.batteryTypeRepository = batteryTypeRepository;
        this.batteryRepository = batteryRepository;
    }

    public List<BatteryTypeResponse> getAllBatteryTypes() {
        return batteryTypeRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public BatteryTypeResponse getBatteryTypeById(Integer id) {
        return toResponse(findBatteryTypeById(id));
    }

    @Transactional
    public BatteryTypeResponse createBatteryType(
            BatteryTypeRequest request
    ) {
        BatteryType batteryType = new BatteryType();

        batteryType.setName(request.name());
        batteryType.setCapacity(request.capacity());
        batteryType.setMaxPower(request.maxPower());
        batteryType.setMaxDischarging(request.maxDischarging());
        batteryType.setEfficiency(request.efficiency());

        return toResponse(batteryTypeRepository.save(batteryType));
    }

    @Transactional
    public BatteryTypeResponse updateBatteryType(
            Integer id,
            BatteryTypeRequest request
    ) {
        BatteryType batteryType = findBatteryTypeById(id);

        batteryType.setName(request.name());
        batteryType.setCapacity(request.capacity());
        batteryType.setMaxPower(request.maxPower());
        batteryType.setMaxDischarging(request.maxDischarging());
        batteryType.setEfficiency(request.efficiency());

        return toResponse(batteryTypeRepository.save(batteryType));
    }

    @Transactional
    public void deleteBatteryType(Integer id) {
        BatteryType batteryType = findBatteryTypeById(id);

        if (batteryRepository.existsByType_Id(id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Cannot delete battery type with id " + id
                            + " because it is still used by batteries."
            );
        }

        batteryTypeRepository.delete(batteryType);
    }

    private BatteryType findBatteryTypeById(Integer id) {
        return batteryTypeRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Battery type not found with id: " + id
                ));
    }

    private BatteryTypeResponse toResponse(BatteryType batteryType) {
        return new BatteryTypeResponse(
                batteryType.getId(),
                batteryType.getName(),
                batteryType.getCapacity(),
                batteryType.getMaxPower(),
                batteryType.getMaxDischarging(),
                batteryType.getEfficiency()
        );
    }
}