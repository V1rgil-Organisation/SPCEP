package com.example.backend.paneltype;

import com.example.backend.paneltype.entity.PanelType;
import org.jspecify.annotations.NonNull;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PanelTypeRepository
        extends JpaRepository<@NonNull PanelType, @NonNull Integer> {

    /**
     * Return global types (user = NULL) and user-specific (user = :username) types.
     */
    @Query("""
            SELECT pt
            FROM PanelType pt
            LEFT JOIN pt.user u
            WHERE pt.user IS NULL OR u.name = :username
            """)
    List<PanelType> findAllAccessibleByUsername(@Param("username") String username);

    /**
     * Return the panel type with the given ID if it is either global (user = NULL) or belongs to the specified user.
     */
    @Query("""
            SELECT pt
            FROM PanelType pt
            LEFT JOIN pt.user u
            WHERE pt.id = :id
              AND (pt.user IS NULL OR u.name = :username)
            """)
    Optional<PanelType> findAccessibleByIdAndUsername(
            @Param("id") Integer id,
            @Param("username") String username
    );

    /**
     * Return the panel type with the given ID if it belongs to the specified user.
     */
    @Query("""
            SELECT pt
            FROM PanelType pt
            WHERE pt.id = :id
              AND pt.user.name = :username
            """)
    Optional<PanelType> findOwnedByIdAndUsername(
            @Param("id") Integer id,
            @Param("username") String username
    );
}