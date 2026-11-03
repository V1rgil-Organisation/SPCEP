/* ============================================================
   Données : User
   ============================================================ */

INSERT INTO user (name, password, admin)
VALUES
    ('admin', '$2a$10$ezgkfjm0GXyuqmkkz7xDhutX4nDcx.O1O11eR1JLgLUBpGVph1xH6', TRUE), # password: admin123
    ('alice', '$2a$10$udgdQdbBJnokiry/5/7zYe12lKZPc2fqkgV6K2khBe2nxTEcQPnFS', FALSE), # password: alice123
    ('bob', '$2a$10$TH9IlkLdPclXWa00tOqmfufM.7dHzZvIuMl9QkEzAGxLhFAcxTN0.', FALSE); # password: bob123

/* ============================================================
   Données : Installation
   ============================================================ */

INSERT INTO installation (name, description, user_id)
VALUES
    ('Installation1','Description Installation 1', 2),
    ('Installation2','', 3),
    ('Installation Solar Low-Tech', 'Installation utilisée dans le Solar Low-Tech Magazine' ,NULL),
    ('Installation-defaut', 'Installation par défaut proposée' ,NULL);


/* ============================================================
   Données : Scenario
   ============================================================ */

INSERT INTO scenario (name, description, date_start, user_id)
VALUES
    (
        'Été 2026',
        'Simulation de production pendant la période estivale',
        '2026-07-01 00:00:00',
        2
    ),
    (
        'Hiver 2026',
        'Simulation de production pendant la période hivernale',
        '2026-12-01 00:00:00',
        3
    ),
    (
        'Scenario par défaut',
        'Scénario visible par tous les utilisateurs',
        '2026-10-01 00:00:00',
        NULL
    );


/* ============================================================
   Données : Period
   ============================================================ */

INSERT INTO period (
    date_end,
    id_scenario,
    temperature
)
VALUES
    ('2026-07-01 12:00:00', 1, 28),
    ('2026-07-01 18:00:00', 1, 25),
    ('2026-01-15 12:00:00', 2, 8),
    ('2026-02-01 00:00:00', 2, 5),
    ('2026-10-01 20:00:00', 3, 18);


/* ============================================================
   Données : WeatherType
   ============================================================ */

INSERT INTO weather_type (
    name,
    default_efficiency
)
VALUES
    ('Ensoleillé', 100.00),
    ('Nuageux', 70.00),
    ('Pluvieux', 40.00),
    ('Orageux', 20.00);


/* ============================================================
   Données : Weather
   ============================================================ */

INSERT INTO weather (
    weather_type,
    efficiency
)
VALUES
    ('Ensoleillé', 100.00),
    ('Nuageux', 70.00),
    ('Pluvieux', 40.00),
    ('Orageux', 20.00);


/* ============================================================
   Données : Weather_application
   ============================================================ */

INSERT INTO weather_application (
    period_id,
    weather_id,
    weather_weight
)
VALUES
    (1, 1, 1),
    (2, 2, 7),
    (2, 1, 3),
    (3, 3, 4),
    (3, 2, 6),
    (4, 4, 2),
    (4, 3, 8),
    (5, 2, 7),
    (5, 3, 3);

/* ============================================================
   Données : Panel_type
   ============================================================ */

INSERT INTO panel_type (
    name,
    user_id,
    power,
    temperature_coefficient
)
VALUES
    ('Monocristallin PERC', NULL, 400.0, 0.00),
    ('Monocristallin TOPCon', NULL, 440.0, 0.00),
    ('Polycristallin', NULL, 300.0, 0.00),
    ('Couches minces', NULL, 250.0, 0.00),
    ('Panneau-test 50Wc', NULL, 50, 0.00),
    ('Panneau-test 10Wc', NULL, 10, 0.00),
    ('SunPower 400W', 1,400.0, 0.00),
    ('EcoPanel 300W', 2,300.0, 0.00),
    ('SolarMax 450W', 3,450.0, 0.00);


/* ============================================================
   Données : Panel
   ============================================================ */

INSERT INTO panel (
    installation_id,
    type_id,
    angle,
    area,
    operational
)
VALUES
    (1, 1, 30.0, 1.80, TRUE),   -- Alice : type global
    (1, 1, 30.0, 1.80, TRUE),   -- Alice : type global
    (1, 3, 30.0, 1.60, TRUE),   -- Alice : son propre type (EcoPanel 300W)
    (2, 4, 35.0, 2.00, TRUE),   -- Bob : son propre type (SolarMax 450W)
    (2, 4, 35.0, 2.00, FALSE),  -- Bob : son propre type (SolarMax 450W)
    (3, 5, 0.0, 0.50, TRUE),
    (3, 6, 0.0, 0.10, TRUE),
    (4, 1, 30.0, 1.80, TRUE),
    (4, 2, 30.0, 1.60, TRUE),
    (4, 3, 35.0, 2.00, TRUE);


/* ============================================================
   Données : Battery_type
   ============================================================ */

INSERT INTO battery_type (
    user_id,
    name,
    capacity,
    max_power_input,
    efficiency
)
VALUES
    (NULL, 'Plomb AGM 12 V – 7 Ah', 84.0, 20.0, 80.00),
    (NULL, 'LiFePO4 12,8 V – 20 Ah', 256.0, 128.0, 95.00),
    (1, 'PowerWall 10', 10.0, 5.0, 90.00),
    (2, 'EcoBattery 5', 5.0, 3.0, 85.00),
    (3, 'SolarStorage 15', 15.0, 7.0, 92.00);


/* ============================================================
   Données : Battery
   ============================================================ */

INSERT INTO battery (
    installation_id,
    type_id,
    operational
)
VALUES
    (1, 1, TRUE),    -- Alice : type global
    (2, 5, TRUE),    -- Bob : son propre type (SolarStorage 15)
    (2, 1, FALSE),   -- Bob : type global
    (3, 1, TRUE);    -- Installation globale : type global uniquement
