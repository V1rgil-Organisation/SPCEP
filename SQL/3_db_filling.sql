SET NAMES utf8mb4;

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
    ('Solar Low-Tech', 'Installation utilisée dans le Solar Low-Tech Magazine' ,NULL),
    ('Université de Bordeaux', 'Installation théorique destinée à l’Université de Bordeaux' ,NULL);


/* ============================================================
   Données : Scenario
   ============================================================ */

INSERT INTO scenario (name, description, date_start, user_id)
VALUES
    (
        'Début Période Hivernale',
        'Simule la transition vers la période hivernale et met en évidence l’impact de l’évolution des conditions météorologiques sur le fonctionnement de l’installation.',
        '2027-11-01 00:00:00',
        1
    ),
    (
        'Pic de fréquentation',
        'Simule une augmentation soudaine du nombre de connexions afin de mettre en évidence l’impact des pics de fréquentation sur le fonctionnement de l’installation',
        '2027-04-01 00:00:00',
        1
    );


/* ============================================================
   Données : Period
   ============================================================ */

INSERT INTO period (
    date_end,
    id_scenario,
    temperature,
    nb_connections
)
VALUES
    ('2028-01-01 00:00:00', 1, 7, 100),
    ('2028-01-30 00:00:00', 1, 5, 100),
    ('2027-04-05 00:00:00', 2, 15, 40),
    ('2027-04-07 00:00:00', 2, 15, 200);

/* ============================================================
   Données : Weather
   ============================================================ */

INSERT INTO weather (
    name,
    cloud_cover
)
VALUES
    ('Ensoleillé', 0.05),
    ('Partiellement couvert', 0.4),
    ('Nuageux', 0.8),
    ('Pluvieux', 0.95),
    ('Orageux', 1.0);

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
    (1, 4, 1),
    (2, 4, 7),
    (2, 2, 3),
    (3, 1, 1),
    (3, 2, 1),
    (4, 1, 1),
    (4, 2, 1);

/* ============================================================
   Données : Panel_type
   ============================================================ */

INSERT INTO panel_type (
    name,
    user_id,
    power,
    temperature_coefficient,
    area
)
VALUES
    ('Monocristallin PERC', NULL, 300.0, -0.0035, 1.5),
    ('Monocristallin TOPCon', NULL, 440.0, -0.003, 1.35),
    ('Polycristallin 50Wc 12V', NULL, 50.0, -0.004, 0.50),
    ('Couches minces', NULL, 250.0, -0.0025, 1.80),
    ('Monocristallin standard 30Wc 12V', NULL, 30, -0.004, 0.20);


/* ============================================================
   Données : Panel
   ============================================================ */

INSERT INTO panel (
    installation_id,
    type_id,
    angle,
    operational
)
VALUES
    (1, 5, NULL, NULL),
    (2, 1, NULL, NULL),
    (2,3, NULL, NULL);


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
    (NULL, 'Plomb AGM 12 V – 14 Ah', 84.0, 84.0, 80.00),
    (NULL, 'LiFePO4 12,8 V – 20 Ah', 256.0, 128.0, 95.00);


/* ============================================================
   Données : Battery
   ============================================================ */

INSERT INTO battery (
    installation_id,
    type_id,
    operational
)
VALUES
    (1, 1, NULL),
    (2,2, NULL);
