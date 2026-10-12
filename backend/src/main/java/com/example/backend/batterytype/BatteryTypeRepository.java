package com.example.backend.batterytype;

import com.example.backend.batterytype.entity.BatteryType;
import org.jspecify.annotations.NonNull;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BatteryTypeRepository
        extends JpaRepository<@NonNull BatteryType, @NonNull Integer> {
}