package com.example.backend.batterytype;

import com.example.backend.battery.BatteryRepository;
import com.example.backend.batterytype.dto.BatteryTypeRequest;
import com.example.backend.batterytype.dto.BatteryTypeResponse;
import com.example.backend.batterytype.entity.BatteryType;
import com.example.backend.user.UserRepository;
import com.example.backend.user.entity.User;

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
    private final UserRepository userRepository;

    public BatteryTypeService(
            BatteryTypeRepository batteryTypeRepository,
            BatteryRepository batteryRepository,
            UserRepository userRepository
    ) {
        this.batteryTypeRepository = batteryTypeRepository;
        this.batteryRepository = batteryRepository;
        this.userRepository = userRepository;
    }

    public List<BatteryTypeResponse> getAllBatteryTypes(String username) {
        return batteryTypeRepository.findAllAccessibleByUsername(username)
                .stream()
                .map(this::toBatteryTypeResponse)
                .toList();
    }

    public BatteryTypeResponse getBatteryTypeById(Integer id, String username) {
        return toBatteryTypeResponse(findAccessibleBatteryTypeOrThrow(id, username));
    }

    @Transactional
    public BatteryTypeResponse createBatteryType(BatteryTypeRequest request, String username) {
        BatteryType batteryType = new BatteryType();
        batteryType.setUser(findUserByNameOrThrow(username));
        copyRequestToBatteryType(request, batteryType);

        return toBatteryTypeResponse(batteryTypeRepository.save(batteryType));
    }

    @Transactional
    public BatteryTypeResponse updateBatteryType(Integer id, BatteryTypeRequest request, String username) {
        BatteryType batteryType = findOwnedBatteryTypeOrThrow(id, username);
        copyRequestToBatteryType(request, batteryType);

        return toBatteryTypeResponse(batteryTypeRepository.save(batteryType));
    }

    @Transactional
    public void deleteBatteryType(Integer id, String username) {
        BatteryType batteryType = findOwnedBatteryTypeOrThrow(id, username);

        batteryRepository.deleteAll(batteryRepository.findByType_Id(id));
        batteryTypeRepository.delete(batteryType);
    }

    private BatteryType findAccessibleBatteryTypeOrThrow(Integer id, String username) {
        return batteryTypeRepository.findAccessibleByIdAndUsername(id, username)
                .orElseThrow(() -> batteryTypeNotFound(id));
    }

    private BatteryType findOwnedBatteryTypeOrThrow(Integer id, String username) {
        return batteryTypeRepository.findOwnedByIdAndUsername(id, username)
                .orElseThrow(() -> batteryTypeNotFound(id));
    }

    private User findUserByNameOrThrow(String username) {
        return userRepository.findByName(username)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found with name: " + username
                ));
    }

    private ResponseStatusException batteryTypeNotFound(Integer id) {
        return new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Battery type not found with id: " + id
        );
    }

    private void copyRequestToBatteryType(BatteryTypeRequest request, BatteryType batteryType) {
        batteryType.setName(request.name());
        batteryType.setCapacity(request.capacity());
        batteryType.setMaxPower(request.maxPower());
        batteryType.setMaxDischarging(request.maxDischarging());
        batteryType.setEfficiency(request.efficiency());
    }

    private BatteryTypeResponse toBatteryTypeResponse(BatteryType batteryType) {
        Integer ownerId = batteryType.getUser() != null ? batteryType.getUser().getId() : null;

        return new BatteryTypeResponse(
                batteryType.getId(),
                ownerId,
                batteryType.getName(),
                batteryType.getCapacity(),
                batteryType.getMaxPower(),
                batteryType.getMaxDischarging(),
                batteryType.getEfficiency()
        );
    }
}