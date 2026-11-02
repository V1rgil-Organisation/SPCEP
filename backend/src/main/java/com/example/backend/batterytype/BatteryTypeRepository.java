package com.example.backend.batterytype;

import com.example.backend.batterytype.entity.BatteryType;
import org.jspecify.annotations.NonNull;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BatteryTypeRepository
        extends JpaRepository<@NonNull BatteryType, @NonNull Integer> {

    /**
     * Return global types (user = NULL) and user-specific (user = :username) types.
     */
    @Query("""
            SELECT bt
            FROM BatteryType bt
            LEFT JOIN bt.user u
            WHERE bt.user IS NULL OR u.name = :username
            """)
    List<BatteryType> findAllAccessibleByUsername(@Param("username") String username);

    /**
     * Return the battery type with the given ID if it is either global (user = NULL) or belongs to the specified user.
     */
    @Query("""
            SELECT bt
            FROM BatteryType bt
            LEFT JOIN bt.user u
            WHERE bt.id = :id
              AND (bt.user IS NULL OR u.name = :username)
            """)
    Optional<BatteryType> findAccessibleByIdAndUsername(
            @Param("id") Integer id,
            @Param("username") String username
    );

    /**
     * Return the panel type with the given ID if it belongs to the specified user.
     */
    @Query("""
            SELECT bt
            FROM BatteryType bt
            WHERE bt.id = :id
              AND bt.user.name = :username
            """)
    Optional<BatteryType> findOwnedByIdAndUsername(
            @Param("id") Integer id,
            @Param("username") String username
    );
}