package com.example.backend.battery;

import com.example.backend.battery.entity.Battery;
import org.jspecify.annotations.NonNull;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BatteryRepository
        extends JpaRepository<@NonNull Battery, @NonNull Integer> {

    boolean existsByType_Id(Integer typeId);
}