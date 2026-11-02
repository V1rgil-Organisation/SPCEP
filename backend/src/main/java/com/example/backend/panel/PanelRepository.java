package com.example.backend.panel;

import com.example.backend.panel.entity.Panel;
import org.jspecify.annotations.NonNull;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PanelRepository
        extends JpaRepository<@NonNull Panel, @NonNull Integer> {

    /**
     * Return all panels of a given type.
     *
     * @param panelTypeId the ID of the panel type
     * @return a list of panels of the given type
     */
    List<Panel> findByType_Id(Integer panelTypeId);

    /**
     * Return all panels of a given installation.
     *
     * @param installationId the ID of the installation
     * @return a list of panels of the given installation
     */
    List<Panel> findByInstallation_Id(Integer installationId);

    /**
     * Return the panel with the given ID if it belongs to the given installation.
     *
     * @param id             the ID of the panel
     * @param installationId the ID of the installation
     * @return the panel if it exists and belongs to the installation, otherwise empty
     */
    Optional<Panel> findByIdAndInstallation_Id(Integer id, Integer installationId);
}