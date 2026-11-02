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

    CONSTRAINT pk_period
        PRIMARY KEY (id),

    CONSTRAINT fk_period_scenario
        FOREIGN KEY (id_scenario)
        REFERENCES scenario(id)
        ON UPDATE CASCADE
        ON DELETE CASCADE

    -- CONSTRAINT chk_period_weather_rate
    --     CHECK (weather_rate >= 0 AND weather_rate <= 100)
);

/* ============================================================
   Table : WeatherType
   ============================================================ */

CREATE TABLE weather_type (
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

CREATE TABLE weather (
    id           INT UNSIGNED AUTO_INCREMENT,
    weather_type VARCHAR(100) NOT NULL,
    efficiency   DECIMAL(5,2) NOT NULL,

    CONSTRAINT pk_weather
        PRIMARY KEY (id),

    CONSTRAINT fk_weather_type
        FOREIGN KEY (weather_type)
        REFERENCES weather_type (name)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    
    CONSTRAINT chk_weather_efficiency
        CHECK (efficiency >= 0 AND efficiency <= 100)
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
    efficiency DECIMAL(5,2) NOT NULL,

    CONSTRAINT pk_panel_type
        PRIMARY KEY (id),
    
    CONSTRAINT chk_panel_type_efficiency
        CHECK (efficiency >= 0 AND efficiency <= 100),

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
    max_power       FLOAT NOT NULL,
    max_discharging FLOAT NOT NULL,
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
        CHECK (longitude >= -180 AND longitude <= 180)
);