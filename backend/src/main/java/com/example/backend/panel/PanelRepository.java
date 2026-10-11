package com.example.backend.panel;

import com.example.backend.panel.entity.Panel;
import org.jspecify.annotations.NonNull;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PanelRepository
        extends JpaRepository<@NonNull Panel, @NonNull Integer> {
}