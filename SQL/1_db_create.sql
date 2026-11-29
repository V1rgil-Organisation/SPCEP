SET NAMES utf8mb4;

/* ============================================================
   Table : User
   ============================================================ */

CREATE TABLE user (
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

CREATE TABLE installation (
    id      INT UNSIGNED AUTO_INCREMENT,
    name     VARCHAR(100) NOT NULL,
    description VARCHAR(255) NULL,
    user_id INT UNSIGNED NULL,

    CONSTRAINT pk_installation
        PRIMARY KEY (id),

    CONSTRAINT fk_installation_user
        FOREIGN KEY (user_id)
        REFERENCES user (id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

/* ============================================================
   Table : Scenario
   ============================================================ */

CREATE TABLE scenario (
    id          INT UNSIGNED AUTO_INCREMENT,
    name        VARCHAR(100) NOT NULL,
    description VARCHAR(255) NULL,
    date_start  DATETIME NOT NULL,
    user_id     INT UNSIGNED NULL,

    CONSTRAINT pk_scenario
        PRIMARY KEY (id),

    CONSTRAINT fk_scenario_user
        FOREIGN KEY (user_id)
        REFERENCES user (id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

/* ============================================================
   Table : Period
   ============================================================ */

CREATE TABLE period (
    id           INT UNSIGNED AUTO_INCREMENT,
    date_end     DATETIME NOT NULL,
    id_scenario  INT UNSIGNED NOT NULL,
    -- weather_rate DECIMAL(5,2) NULL,
    temperature  INT NOT NULL,
    nb_connections INT NOT NULL DEFAULT 0,

    CONSTRAINT pk_period
        PRIMARY KEY (id),
    
    CONSTRAINT c_nb_connections CHECK (nb_connections >= 0),

    CONSTRAINT fk_period_scenario
        FOREIGN KEY (id_scenario)
        REFERENCES scenario(id)
        ON UPDATE CASCADE
        ON DELETE CASCADE

    -- CONSTRAINT chk_period_weather_rate
    --     CHECK (weather_rate >= 0 AND weather_rate <= 100)
);

/* ============================================================
   Table : Weather
   ============================================================ */

CREATE TABLE weather
(
    id         INT UNSIGNED AUTO_INCREMENT,
    name       VARCHAR(100)  NOT NULL,
    cloud_cover FLOAT NOT NULL,
    -- fcloud = a + (1 - a)(1 - cloud_cover) with a as residual radiation
    fcloud FLOAT GENERATED ALWAYS AS (0.35 + (1 - 0.35) * (1 - cloud_cover)) STORED,

    CONSTRAINT pk_weather
        PRIMARY KEY (id),

    CONSTRAINT uq_weather_name
        UNIQUE (name),

    CONSTRAINT chk_cloud_cover
        CHECK (cloud_cover >= 0 AND cloud_cover <= 1)
);

/* ============================================================
   Table : Weather_application
   ============================================================ */

CREATE TABLE weather_application (
    period_id  INT UNSIGNED,
    weather_id INT UNSIGNED,
    weather_weight INT NOT NULL,

    CONSTRAINT pk_weather_application
        PRIMARY KEY (period_id, weather_id),

    CONSTRAINT fk_weather_application_period
        FOREIGN KEY (period_id)
        REFERENCES period(id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT fk_weather_application_weather
        FOREIGN KEY (weather_id)
        REFERENCES weather(id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

/* ============================================================
   Table : Panel_type
   ============================================================ */

CREATE TABLE panel_type (
    id         INT UNSIGNED AUTO_INCREMENT,
    user_id    INT UNSIGNED NULL,
    name       VARCHAR(100) NOT NULL,
    power      FLOAT NOT NULL,
    temperature_coefficient FLOAT NOT NULL,

    CONSTRAINT pk_panel_type
        PRIMARY KEY (id),

    CONSTRAINT fk_panel_type_user
        FOREIGN KEY (user_id)
        REFERENCES user(id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

/* ============================================================
   Table : Panel
   ============================================================ */

CREATE TABLE panel (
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
        REFERENCES installation(id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT fk_panel_type
        FOREIGN KEY (type_id)
        REFERENCES panel_type(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

/* ============================================================
   Table : Battery_type
   ============================================================ */

CREATE TABLE battery_type (
    id              INT UNSIGNED AUTO_INCREMENT,
    user_id         INT UNSIGNED NULL,
    name            VARCHAR(100) NOT NULL,
    capacity        FLOAT NOT NULL,
    max_power_input FLOAT NOT NULL,
    efficiency      DECIMAL(5,2) NOT NULL,

    CONSTRAINT pk_battery_type
        PRIMARY KEY (id),
    
    CONSTRAINT chk_battery_type_efficiency
        CHECK (efficiency >= 0 AND efficiency <= 100),

    CONSTRAINT fk_battery_type_user
        FOREIGN KEY (user_id)
        REFERENCES user(id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

/* ============================================================
   Table : Battery
   ============================================================ */

CREATE TABLE battery (
    id          INT UNSIGNED AUTO_INCREMENT,
    installation_id    INT UNSIGNED NOT NULL,
    type_id     INT UNSIGNED NOT NULL,
    operational BOOLEAN NOT NULL DEFAULT TRUE,

    CONSTRAINT pk_battery
        PRIMARY KEY (id),

    CONSTRAINT fk_battery_installation
        FOREIGN KEY (installation_id)
        REFERENCES installation(id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT fk_battery_type
        FOREIGN KEY (type_id)
        REFERENCES battery_type(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

/* ============================================================
   Table : Parameter
   ============================================================ */
CREATE TABLE parameter (
    id         INT UNSIGNED AUTO_INCREMENT,
    user_id    INT UNSIGNED NOT NULL,
    latitude  DECIMAL(8,6) NOT NULL,
    longitude DECIMAL(9,6) NOT NULL,
    connection_cost DECIMAL(12,6) NOT NULL DEFAULT 0.001,
    idle_consumption DECIMAL(12,6) NOT NULL DEFAULT 100,
    CONSTRAINT pk_parameter PRIMARY KEY (id),
    CONSTRAINT uq_parameter_user UNIQUE (user_id),
    CONSTRAINT fk_parameter_user
        FOREIGN KEY (user_id)
        REFERENCES user (id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    CONSTRAINT chk_parameter_latitude
        CHECK (latitude >= -90 AND latitude <= 90),

    CONSTRAINT chk_parameter_longitude
        CHECK (longitude >= -180 AND longitude <= 180),

    CONSTRAINT chk_parameter_connection_cost
        CHECK (connection_cost >= 0),

    CONSTRAINT chk_parameter_idle_consumption
        CHECK (idle_consumption >= 0)
);