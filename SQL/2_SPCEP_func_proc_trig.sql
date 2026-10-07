/*
   Function: END_PERIOD_SCENARIO
   Description: Returns the end date of the period for a given scenario.
   Parameters:
       - scenario_id: The ID of the scenario for which to retrieve the end date.
   Returns:
       - DATETIME: The end date of the period associated with the specified scenario.
*/

DROP FUNCTION IF EXISTS END_PERIOD_SCENARIO;

DELIMITER $$

CREATE FUNCTION END_PERIOD_SCENARIO(scenario_id INT UNSIGNED)
RETURNS DATETIME
READS SQL DATA
BEGIN
    DECLARE end_period DATETIME;

    SELECT MAX(date_end)
    INTO end_period
    FROM Period
    WHERE id_scenario = scenario_id;

    RETURN end_period;
END$$


/*
   Function: START_DATE_PERIOD
   Description: Returns the start date of the period for a given period ID.
   Parameters:
       - period_id: The ID of the period for which to retrieve the start date.
   Returns:
       - DATETIME: The start date of the specified period.
*/

DROP FUNCTION IF EXISTS START_DATE_PERIOD;

CREATE FUNCTION START_DATE_PERIOD(period_id INT UNSIGNED)
RETURNS DATETIME
READS SQL DATA
BEGIN
    DECLARE start_period DATETIME;

    SELECT MAX(date_end)
    INTO start_period
    FROM Period
    WHERE id_scenario = (
        SELECT id_scenario
        FROM Period
        WHERE id = period_id
    )
    AND date_end < (
        SELECT date_end
        FROM Period
        WHERE id = period_id
    );

    RETURN IFNULL(
        start_period,
        (
            SELECT date_start
            FROM Scenario
            WHERE id = (
                SELECT id_scenario
                FROM Period
                WHERE id = period_id
            )
        )
    );
END$$

DELIMITER ;