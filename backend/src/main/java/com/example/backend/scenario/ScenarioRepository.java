package com.example.backend.scenario;

import com.example.backend.scenario.entity.Scenario;
import org.jspecify.annotations.NonNull;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ScenarioRepository extends JpaRepository<@NonNull Scenario, @NonNull Integer> {

    @Query("""
            SELECT s
            FROM Scenario s
            LEFT JOIN s.user u
            WHERE s.user IS NULL OR u.name = :username
            """)
    List<Scenario> findAllAccessibleByUsername(@Param("username") String username);

    @Query("""
            SELECT s
            FROM Scenario s
            LEFT JOIN s.user u
            WHERE s.id = :id
              AND (s.user IS NULL OR u.name = :username)
            """)
    Optional<Scenario> findAccessibleByIdAndUsername(
            @Param("id") Integer id,
            @Param("username") String username
    );

    @Query("""
            SELECT s
            FROM Scenario s
            WHERE s.id = :id
              AND s.user.name = :username
            """)
    Optional<Scenario> findOwnedByIdAndUsername(
            @Param("id") Integer id,
            @Param("username") String username
    );
}
