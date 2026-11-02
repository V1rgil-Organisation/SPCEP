package com.example.backend.battery;

import com.example.backend.battery.entity.Battery;
import org.jspecify.annotations.NonNull;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BatteryRepository
        extends JpaRepository<@NonNull Battery, @NonNull Integer> {

    /**
     * Return all batteries of a given type.
     *
     * @param batteryTypeId the ID of the battery type
     * @return a list of batteries of the given type
     */
    List<Battery> findByType_Id(Integer batteryTypeId);

    /**
     * Return all batteries of a given installation.
     *
     * @param installationId the ID of the installation
     * @return a list of batteries of the given installation
     */
    List<Battery> findByInstallation_Id(Integer installationId);

    /**
     * Return a battery by its ID and the ID of its installation.
     *
     * @param id the ID of the battery
     * @param installationId the ID of the installation
     * @return the battery with the given ID and installation ID, if it exists
     */
    Optional<Battery> findByIdAndInstallation_Id(Integer id, Integer installationId);
}