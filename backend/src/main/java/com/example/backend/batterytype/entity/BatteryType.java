package com.example.backend.batterytype.entity;

import com.example.backend.battery.entity.Battery;
import com.example.backend.user.entity.User;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

import java.math.BigDecimal;
import java.util.LinkedHashSet;
import java.util.Set;

@Entity
@Table(name = "battery_type")
public class BatteryType {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id", columnDefinition = "int UNSIGNED not null")
    private Integer id;

    @Size(max = 100)
    @NotNull
    @Column(name = "name", nullable = false, length = 100)
    private String name;

    @NotNull
    @Column(name = "capacity", nullable = false)
    private Float capacity;

    @NotNull
    @Column(name = "max_power", nullable = false)
    private Float maxPower;

    @NotNull
    @Column(name = "max_discharging", nullable = false)
    private Float maxDischarging;

    @NotNull
    @Column(name = "efficiency", nullable = false, precision = 5, scale = 2)
    private BigDecimal efficiency;

    @OneToMany(mappedBy = "type")
    private Set<Battery> batteries = new LinkedHashSet<>();
    @ManyToOne(fetch = FetchType.LAZY)
    @OnDelete(action = OnDeleteAction.CASCADE)
    @JoinColumn(name = "user_id")
    private User user;

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Float getCapacity() {
        return capacity;
    }

    public void setCapacity(Float capacity) {
        this.capacity = capacity;
    }

    public Float getMaxPower() {
        return maxPower;
    }

    public void setMaxPower(Float maxPower) {
        this.maxPower = maxPower;
    }

    public Float getMaxDischarging() {
        return maxDischarging;
    }

    public void setMaxDischarging(Float maxDischarging) {
        this.maxDischarging = maxDischarging;
    }

    public BigDecimal getEfficiency() {
        return efficiency;
    }

    public void setEfficiency(BigDecimal efficiency) {
        this.efficiency = efficiency;
    }

    public Set<Battery> getBatteries() {
        return batteries;
    }

    public void setBatteries(Set<Battery> batteries) {
        this.batteries = batteries;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

}