package com.example.backend.installation;

import com.example.backend.installation.entity.Installation;
import org.jspecify.annotations.NonNull;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InstallationRepository
        extends JpaRepository<@NonNull Installation, @NonNull Integer> {

    /**
     * Return all installations accessible by the user.
     *
     * @param username the name of the user
     * @return a list of installations accessible by the user
     */
    @Query("""
            SELECT i
            FROM Installation i
            LEFT JOIN i.user u
            WHERE i.user IS NULL OR u.name = :username
            """)
    List<Installation> findAllAccessibleByUsername(@Param("username") String username);

    /**
     * Return the installation with the given ID if it is accessible by the user.
     *
     * @param id       the ID of the installation
     * @param username the name of the user
     * @return the installation if it exists and is accessible by the user, otherwise empty
     */
    @Query("""
            SELECT i
            FROM Installation i
            LEFT JOIN i.user u
            WHERE i.id = :id
              AND (i.user IS NULL OR u.name = :username)
            """)
    Optional<Installation> findAccessibleByIdAndUsername(
            @Param("id") Integer id,
            @Param("username") String username
    );

    /**
     * Return the installation owned by the user.
     *
     * @param id       the ID of the installation
     * @param username the name of the user
     * @return the installation if it exists and is owned by the user, otherwise empty
     */
    @Query("""
            SELECT i
            FROM Installation i
            WHERE i.id = :id
              AND i.user.name = :username
            """)
    Optional<Installation> findOwnedByIdAndUsername(
            @Param("id") Integer id,
            @Param("username") String username
    );
}