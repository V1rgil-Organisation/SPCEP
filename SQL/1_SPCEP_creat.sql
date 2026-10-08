/* ============================================================
   Création de la base de données
   ============================================================ */

DROP DATABASE IF EXISTS SPCEP;

CREATE DATABASE SPCEP
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE SPCEP;

/* ============================================================
   Table : User
   ============================================================ */

CREATE TABLE User (
    id       INT UNSIGNED AUTO_INCREMENT,
    name     VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    admin    BOOLEAN NOT NULL DEFAULT FALSE,

    CONSTRAINT pk_user
        PRIMARY KEY (id)
);


/* ============================================================
   Table : Installation
   ============================================================ */

CREATE TABLE Installation (
    id      INT UNSIGNED AUTO_INCREMENT,
    nom     VARCHAR(100) NOT NULL,
    user_id INT UNSIGNED NULL,

    CONSTRAINT pk_installation
        PRIMARY KEY (id),

    CONSTRAINT fk_installation_user
        FOREIGN KEY (user_id)
        REFERENCES User(id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

/* ============================================================
   Table : Scenario
   ============================================================ */

CREATE TABLE Scenario (
    id          INT UNSIGNED AUTO_INCREMENT,
    name        VARCHAR(100) NOT NULL,
    description VARCHAR(255) NULL,
    date_start  DATETIME NOT NULL,
    user_id     INT UNSIGNED NULL,

    CONSTRAINT pk_scenario
        PRIMARY KEY (id),

    CONSTRAINT fk_scenario_user
        FOREIGN KEY (user_id)
        REFERENCES User(id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

/* ============================================================
   Table : Period
   ============================================================ */

CREATE TABLE Period (
    id           INT UNSIGNED AUTO_INCREMENT,
    date_end     DATETIME NOT NULL,
    id_scenario  INT UNSIGNED NOT NULL,
    -- weather_rate DECIMAL(5,2) NULL,
    temperature  INT NOT NULL,

    CONSTRAINT pk_period
        PRIMARY KEY (id),

    CONSTRAINT fk_period_scenario
        FOREIGN KEY (id_scenario)
        REFERENCES Scenario(id)
        ON UPDATE CASCADE
        ON DELETE CASCADE

    -- CONSTRAINT chk_period_weather_rate
    --     CHECK (weather_rate >= 0 AND weather_rate <= 100)
);

/* ============================================================
   Table : WeatherType
   ============================================================ */

CREATE TABLE WeatherType (
    name               VARCHAR(100),
    default_efficiency DECIMAL(5,2) NOT NULL,

    CONSTRAINT pk_weather_type
        PRIMARY KEY (name),

    CONSTRAINT chk_weather_type_efficiency
        CHECK (default_efficiency >= 0 AND default_efficiency <= 100)
);

/* ============================================================
   Table : Weather
   ============================================================ */

CREATE TABLE Weather (
    id           INT UNSIGNED AUTO_INCREMENT,
    weather_type VARCHAR(100) NOT NULL,
    efficiency   DECIMAL(5,2) NOT NULL,

    CONSTRAINT pk_weather
        PRIMARY KEY (id),

    CONSTRAINT fk_weather_type
        FOREIGN KEY (weather_type)
        REFERENCES WeatherType(name)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    
    CONSTRAINT chk_weather_efficiency
        CHECK (efficiency >= 0 AND efficiency <= 100)
);

/* ============================================================
   Table : Weather_application
   ============================================================ */

CREATE TABLE Weather_application (
    period_id  INT UNSIGNED,
    weather_id INT UNSIGNED,
    weather_weight INT NOT NULL,

    CONSTRAINT pk_weather_application
        PRIMARY KEY (period_id, weather_id),

    CONSTRAINT fk_weather_application_period
        FOREIGN KEY (period_id)
        REFERENCES Period(id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT fk_weather_application_weather
        FOREIGN KEY (weather_id)
        REFERENCES Weather(id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

/* ============================================================
   Table : Panel_type
   ============================================================ */

CREATE TABLE Panel_type (
    id         INT UNSIGNED AUTO_INCREMENT,
    name       VARCHAR(100) NOT NULL,
    power      FLOAT NOT NULL,
    efficiency DECIMAL(5,2) NOT NULL,

    CONSTRAINT pk_panel_type
        PRIMARY KEY (id),
    
    CONSTRAINT chk_panel_type_efficiency
        CHECK (efficiency >= 0 AND efficiency <= 100)
);

/* ============================================================
   Table : Panel
   ============================================================ */

CREATE TABLE Panel (
    id          INT UNSIGNED AUTO_INCREMENT,
    installation_id    INT UNSIGNED NOT NULL,
    type_id     INT UNSIGNED NOT NULL,
    angle       FLOAT NOT NULL,
    area        FLOAT NOT NULL,
    operational BOOLEAN NOT NULL DEFAULT TRUE,

    CONSTRAINT pk_panel
        PRIMARY KEY (id),

    CONSTRAINT fk_panel_installation
        FOREIGN KEY (installation_id)
        REFERENCES Installation(id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT fk_panel_type
        FOREIGN KEY (type_id)
        REFERENCES Panel_type(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

/* ============================================================
   Table : Battery_type
   ============================================================ */

CREATE TABLE Battery_type (
    id              INT UNSIGNED AUTO_INCREMENT,
    name            VARCHAR(100) NOT NULL,
    capacity        FLOAT NOT NULL,
    max_power       FLOAT NOT NULL,
    max_discharging FLOAT NOT NULL,
    efficiency      DECIMAL(5,2) NOT NULL,

    CONSTRAINT pk_battery_type
        PRIMARY KEY (id),
    
    CONSTRAINT chk_battery_type_efficiency
        CHECK (efficiency >= 0 AND efficiency <= 100)
);

/* ============================================================
   Table : Battery
   ============================================================ */

CREATE TABLE Battery (
    id          INT UNSIGNED AUTO_INCREMENT,
    installation_id    INT UNSIGNED NOT NULL,
    type_id     INT UNSIGNED NOT NULL,
    operational BOOLEAN NOT NULL DEFAULT TRUE,

    CONSTRAINT pk_battery
        PRIMARY KEY (id),

    CONSTRAINT fk_battery_installation
        FOREIGN KEY (installation_id)
        REFERENCES Installation(id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT fk_battery_type
        FOREIGN KEY (type_id)
        REFERENCES Battery_type(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

/* ============================================================
   Table : Parameter
   ============================================================ */
CREATE TABLE Parameter (
    id         INT UNSIGNED AUTO_INCREMENT,
    user_id    INT UNSIGNED NOT NULL,
    latitude   INT NULL,
    longitude  INT NULL,
    CONSTRAINT pk_parameter PRIMARY KEY (id),
    CONSTRAINT uq_parameter_user UNIQUE (user_id),
    CONSTRAINT fk_parameter_user
        FOREIGN KEY (user_id)
        REFERENCES User(id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);