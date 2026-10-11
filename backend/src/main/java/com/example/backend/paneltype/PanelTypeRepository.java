package com.example.backend.paneltype;

import com.example.backend.paneltype.entity.PanelType;
import org.jspecify.annotations.NonNull;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PanelTypeRepository
        extends JpaRepository<@NonNull PanelType, @NonNull Integer> {
}