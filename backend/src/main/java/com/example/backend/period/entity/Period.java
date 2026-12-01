package com.example.backend.period.entity;

import com.example.backend.scenario.entity.Scenario;
import com.example.backend.weather_application.entity.WeatherApplication;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import org.hibernate.annotations.ColumnDefault;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

import org.jspecify.annotations.NonNull;
import java.time.Instant;
import java.util.LinkedHashSet;
import java.util.Set;

@Entity
@Table(name = "period")
public class Period {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id", columnDefinition = "int UNSIGNED not null")
    private Integer id;

    @NotNull
    @Column(name = "date_end", nullable = false)
    private Instant dateEnd;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @OnDelete(action = OnDeleteAction.CASCADE)
    @JoinColumn(name = "id_scenario", nullable = false)
    private Scenario idScenario;

    @NotNull
    @Column(name = "temperature", nullable = false)
    private Integer temperature;

    @NotNull
    @ColumnDefault("0")
    @PositiveOrZero
    @Column(name = "nb_connections", nullable = false)
    private Integer nbConnections = 0;

    @NonNull
    @OneToMany(mappedBy = "period")
    private Set<WeatherApplication> weatherApp = new LinkedHashSet<>();

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public Instant getDateEnd() {
        return dateEnd;
    }

    public void setDateEnd(Instant dateEnd) {
        this.dateEnd = dateEnd;
    }

    public Scenario getIdScenario() {
        return idScenario;
    }

    public void setIdScenario(Scenario idScenario) {
        this.idScenario = idScenario;
    }

    public Integer getTemperature() {
        return temperature;
    }

    public void setTemperature(Integer temperature) {
        this.temperature = temperature;
    }

    public Integer getNbConnections() {
        return nbConnections;
    }

    public void setNbConnections(Integer nbConnections) {
        this.nbConnections = nbConnections;
    }

    @NonNull
    public Set<WeatherApplication> getWeatherApplications() {
        return weatherApp;
    }

    public void setWeatherApplications(@NonNull Set<WeatherApplication> weatherApp) {
        this.weatherApp = weatherApp;
    }

}