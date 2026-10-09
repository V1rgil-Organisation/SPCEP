package com.example.backend.installation;

import com.example.backend.installation.entity.Installation;
import org.jspecify.annotations.NonNull;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface InstallationRepository
        extends JpaRepository<@NonNull Installation, @NonNull Integer> {
}