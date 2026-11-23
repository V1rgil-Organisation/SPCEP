DELIMITER $$

/*
   Function: END_PERIOD_SCENARIO
   Description: Returns the end date of the period for a given scenario.
   Parameters:
       - scenario_id: The ID of the scenario for which to retrieve the end date.
   Returns:
       - DATETIME: The end date of the period associated with the specified scenario.
*/

DROP FUNCTION IF EXISTS END_PERIOD_SCENARIO$$

CREATE FUNCTION END_PERIOD_SCENARIO(scenario_id INT UNSIGNED)
    RETURNS DATETIME
    READS SQL DATA
BEGIN
    DECLARE end_period DATETIME;

    SELECT MAX(date_end)
    INTO end_period
    FROM period
    WHERE id_scenario = scenario_id;

    RETURN end_period;
END$$

/*
   Function: F_CLOUD
   Description: Converts a weather cloud-cover value into a production factor.
                A completely clear sky (0) gives 1.0; a completely overcast
                sky (1) gives 0.35.
   Parameters:
       - weather_id: The ID of the weather record to use.
   Returns:
       - FLOAT: The production factor, or NULL if the weather ID does not exist.
*/

DROP FUNCTION IF EXISTS F_CLOUD$$

CREATE FUNCTION F_CLOUD(weather_id INT UNSIGNED)
    RETURNS FLOAT
    READS SQL DATA
BEGIN
    DECLARE c FLOAT;

    SELECT cloud_cover
    INTO c
    FROM weather
    WHERE id = weather_id;

    IF c IS NULL THEN
        RETURN NULL;
    END IF;

    RETURN 0.35 + (1 - 0.35) * (1 - c); /*0.35 correspond to residual radiation*/
END$$


/*
   Function: START_DATE_PERIOD
   Description: Returns the start date of the period for a given period ID.
   Parameters:
       - period_id: The ID of the period for which to retrieve the start date.
   Returns:
       - DATETIME: The start date of the specified period.
*/

DROP FUNCTION IF EXISTS START_DATE_PERIOD$$

CREATE FUNCTION START_DATE_PERIOD(period_id INT UNSIGNED)
    RETURNS DATETIME
    READS SQL DATA
BEGIN
    DECLARE start_period DATETIME;

    SELECT MAX(date_end)
    INTO start_period
    FROM period
    WHERE id_scenario = (
        SELECT id_scenario
        FROM period
        WHERE id = period_id
    )
      AND date_end < (
        SELECT date_end
        FROM period
        WHERE id = period_id
    );

    RETURN IFNULL(
            start_period,
            (
                SELECT date_start
                FROM scenario
                WHERE id = (
                    SELECT id_scenario
                    FROM period
                    WHERE id = period_id
                )
            )
           );
END$$


/*
   Trigger: ADD_PARAMETERS_AFTER_INSERT
   Description: Automatically inserts a new record into the Parameter table
                after a new User is inserted.
   Trigger Event: AFTER INSERT on User table
*/

DROP TRIGGER IF EXISTS ADD_PARAMETERS_AFTER_INSERT$$

CREATE TRIGGER ADD_PARAMETERS_AFTER_INSERT
    AFTER INSERT ON user
    FOR EACH ROW
BEGIN
    INSERT INTO parameter (user_id, longitude, latitude)
    VALUES (NEW.id, 0.0, 0.0);
END$$


/*
   Procedure: ASSERT_DEVICE_ALLOWED
   Description: Raises an error if a device whose type belongs to p_type_user_id
                cannot be installed in the given installation.
                A device is allowed when its type is global (NULL) or owned by
                the same user as the installation. A global installation
                (user_id NULL) therefore only accepts global types.
   Parameters:
       - p_installation_id: The ID of the installation receiving the device.
       - p_type_user_id: The owner of the device type (NULL for a global type).
*/

DROP PROCEDURE IF EXISTS ASSERT_DEVICE_ALLOWED$$

CREATE PROCEDURE ASSERT_DEVICE_ALLOWED(
    IN p_installation_id INT UNSIGNED,
    IN p_type_user_id    INT UNSIGNED
)
BEGIN
    DECLARE v_installation_user_id INT UNSIGNED;

    SELECT user_id
    INTO v_installation_user_id
    FROM installation
    WHERE id = p_installation_id;

    IF p_type_user_id IS NOT NULL
        AND NOT (p_type_user_id <=> v_installation_user_id) THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'A device type owned by a user can only be used in an installation owned by the same user';
    END IF;
END$$


/**
   Trigger: PANEL_CHECK_OWNER_BEFORE_INSERT
   Description: Checks if the panel type is allowed in the installation before inserting a new panel.
   Trigger Event: BEFORE INSERT on Panel table
*/
DROP TRIGGER IF EXISTS PANEL_CHECK_OWNER_BEFORE_INSERT$$

CREATE TRIGGER PANEL_CHECK_OWNER_BEFORE_INSERT
    BEFORE INSERT ON panel
    FOR EACH ROW
BEGIN
    DECLARE v_type_user_id INT UNSIGNED;

    SELECT user_id INTO v_type_user_id FROM panel_type WHERE id = NEW.type_id;
    CALL ASSERT_DEVICE_ALLOWED(NEW.installation_id, v_type_user_id);
END$$

/**
   Trigger: PANEL_CHECK_OWNER_BEFORE_UPDATE
   Description: Checks if the panel type is allowed in the installation before updating a panel.
   Trigger Event: BEFORE UPDATE on Panel table
*/
DROP TRIGGER IF EXISTS PANEL_CHECK_OWNER_BEFORE_UPDATE$$

CREATE TRIGGER PANEL_CHECK_OWNER_BEFORE_UPDATE
    BEFORE UPDATE ON panel
    FOR EACH ROW
BEGIN
    DECLARE v_type_user_id INT UNSIGNED;

    SELECT user_id INTO v_type_user_id FROM panel_type WHERE id = NEW.type_id;
    CALL ASSERT_DEVICE_ALLOWED(NEW.installation_id, v_type_user_id);
END$$

/*
   Trigger: BATTERY_CHECK_OWNER_BEFORE_INSERT
   Description: Checks if the battery type is allowed in the installation before inserting a new battery.
   Trigger Event: BEFORE INSERT on Battery table
*/
DROP TRIGGER IF EXISTS BATTERY_CHECK_OWNER_BEFORE_INSERT$$

CREATE TRIGGER BATTERY_CHECK_OWNER_BEFORE_INSERT
    BEFORE INSERT ON battery
    FOR EACH ROW
BEGIN
    DECLARE v_type_user_id INT UNSIGNED;

    SELECT user_id INTO v_type_user_id FROM battery_type WHERE id = NEW.type_id;
    CALL ASSERT_DEVICE_ALLOWED(NEW.installation_id, v_type_user_id);
END$$

DROP TRIGGER IF EXISTS BATTERY_CHECK_OWNER_BEFORE_UPDATE$$

CREATE TRIGGER BATTERY_CHECK_OWNER_BEFORE_UPDATE
    BEFORE UPDATE ON battery
    FOR EACH ROW
BEGIN
    DECLARE v_type_user_id INT UNSIGNED;

    SELECT user_id INTO v_type_user_id FROM battery_type WHERE id = NEW.type_id;
    CALL ASSERT_DEVICE_ALLOWED(NEW.installation_id, v_type_user_id);
END$$

/*
   Trigger: INSTALLATION_CHECK_DEVICES_BEFORE_UPDATE
   Description: An installation cannot change owner (nor become global)
                while it contains devices whose type is owned by another user.
*/

DROP TRIGGER IF EXISTS INSTALLATION_CHECK_DEVICES_BEFORE_UPDATE$$

CREATE TRIGGER INSTALLATION_CHECK_DEVICES_BEFORE_UPDATE
    BEFORE UPDATE ON installation
    FOR EACH ROW
BEGIN
    IF NOT (NEW.user_id <=> OLD.user_id) AND (
        EXISTS (
            SELECT 1
            FROM panel p
                     JOIN panel_type pt ON pt.id = p.type_id
            WHERE p.installation_id = NEW.id
              AND pt.user_id IS NOT NULL
              AND NOT (pt.user_id <=> NEW.user_id)
        )
            OR EXISTS (
            SELECT 1
            FROM battery b
                     JOIN battery_type bt ON bt.id = b.type_id
            WHERE b.installation_id = NEW.id
              AND bt.user_id IS NOT NULL
              AND NOT (bt.user_id <=> NEW.user_id)
        )
        ) THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Cannot change the owner of an installation that contains devices with a type owned by another user';
    END IF;
END$$

/*
   Trigger: PANEL_TYPE_CHECK_USAGE_BEFORE_UPDATE
   Description: A panel type cannot be assigned to a user while it is used
                in an installation that does not belong to this user.
*/

DROP TRIGGER IF EXISTS PANEL_TYPE_CHECK_USAGE_BEFORE_UPDATE$$

CREATE TRIGGER PANEL_TYPE_CHECK_USAGE_BEFORE_UPDATE
    BEFORE UPDATE ON panel_type
    FOR EACH ROW
BEGIN
    IF NEW.user_id IS NOT NULL
        AND NOT (NEW.user_id <=> OLD.user_id)
        AND EXISTS (
            SELECT 1
            FROM panel p
                     JOIN installation i ON i.id = p.installation_id
            WHERE p.type_id = NEW.id
              AND NOT (i.user_id <=> NEW.user_id)
        ) THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Cannot assign this panel type to a user: it is used in installations of other owners';
    END IF;
END$$

/*
   Trigger: BATTERY_TYPE_CHECK_USAGE_BEFORE_UPDATE
   Description: A battery type cannot be assigned to a user while it is used
                in an installation that does not belong to this user.
*/

DROP TRIGGER IF EXISTS BATTERY_TYPE_CHECK_USAGE_BEFORE_UPDATE$$

CREATE TRIGGER BATTERY_TYPE_CHECK_USAGE_BEFORE_UPDATE
    BEFORE UPDATE ON battery_type
    FOR EACH ROW
BEGIN
    IF NEW.user_id IS NOT NULL
        AND NOT (NEW.user_id <=> OLD.user_id)
        AND EXISTS (
            SELECT 1
            FROM battery b
                     JOIN installation i ON i.id = b.installation_id
            WHERE b.type_id = NEW.id
              AND NOT (i.user_id <=> NEW.user_id)
        ) THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Cannot assign this battery type to a user: it is used in installations of other owners';
    END IF;
END$$

DELIMITER ;