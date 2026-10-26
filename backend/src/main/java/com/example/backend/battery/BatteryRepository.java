package com.example.backend.battery;

import com.example.backend.battery.entity.Battery;
import org.jspecify.annotations.NonNull;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BatteryRepository
        extends JpaRepository<@NonNull Battery, @NonNull Integer> {

    List<Battery> findByType_Id(Integer batteryTypeId);
}