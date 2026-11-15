package com.example.backend.period;

import com.example.backend.period.entity.Period;
import org.jspecify.annotations.NonNull;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PeriodRepository extends JpaRepository<@NonNull Period, @NonNull Integer> {

    @Query("""
            SELECT p
            FROM Period p
            JOIN p.idScenario s
            LEFT JOIN s.user u
            WHERE s.id = :scenarioId
              AND (s.user IS NULL OR u.name = :username)
            ORDER BY p.dateEnd
            """)
    List<Period> findAllAccessibleByScenarioIdAndUsername(
            @Param("scenarioId") Integer scenarioId,
            @Param("username") String username
    );

    @Query("""
            SELECT p
            FROM Period p
            JOIN p.idScenario s
            LEFT JOIN s.user u
            WHERE p.id = :periodId
              AND s.id = :scenarioId
              AND (s.user IS NULL OR u.name = :username)
            """)
    Optional<Period> findAccessibleByIdAndScenarioIdAndUsername(
            @Param("periodId") Integer periodId,
            @Param("scenarioId") Integer scenarioId,
            @Param("username") String username
    );

    @Query("""
            SELECT p
            FROM Period p
            JOIN p.idScenario s
            WHERE p.id = :periodId
              AND s.id = :scenarioId
              AND s.user.name = :username
            """)
    Optional<Period> findOwnedByIdAndScenarioIdAndUsername(
            @Param("periodId") Integer periodId,
            @Param("scenarioId") Integer scenarioId,
            @Param("username") String username
    );
}
