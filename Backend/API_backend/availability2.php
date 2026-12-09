<?php

require __DIR__ . '/../config_backend/db.php';
require __DIR__ . '/../config_backend/helpers.php';

session_start();

if (!isset($_SESSION['user_id'])) {
    respond(['error' => 'Unauthorized'], 401);
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET' && $_SERVER['REQUEST_METHOD'] !== 'PUT') {
    respond(['error' => 'Method not allowed'], 405);
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    try {
        $statement = getDB()->prepare(
            'SELECT availability_date FROM availability_days WHERE user_id = ?'
        );

        $statement->execute([$_SESSION['user_id']]);

        $dates = $statement->fetchAll(PDO::FETCH_COLUMN);

       // create availability variable and start with an emptyu array.
        $availability = [];
       // loops through the dates for each date and sets the value to true in the availability array.
        foreach ($dates as $date) {
            $availability[$date] = true;
        }

        respond(['availability' => (object) $availability], 200);
    } catch (PDOException $e) {
        respond(['error' => 'Database error'], 500);
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    $in = jsonInput();

    if (!isset($in['availability_date'], $in['available'])) {
        respond(['error' => 'Availability date and available status are required'], 400);
    }
     // tells the system that we expect a boolean value.
    if (!is_bool($in['available'])) {
        respond(['error' => 'Available must be true or false'], 400);
    }

    if (!is_string($in['availability_date']) ||
        !preg_match('/^\d{4}-\d{2}-\d{2}$/D', $in['availability_date'])) {
        respond(['error' => 'Availability date must be in YYYY-MM-DD format'], 400);
    }
   // explode function splits the date using -
    $dateParts = explode('-', $in['availability_date']);
    // convert date parts from string to int
    $year = (int) $dateParts[0];
    $month = (int) $dateParts[1];
    $day = (int) $dateParts[2];
    // checkdate function checks the date.
    $validDate = checkdate($month, $day, $year);

    if (!$validDate) {
        respond(['error' => 'Availability date must be a real calendar date'], 400);
    }

    try {
        $db = getDB();

        if ($in['available']) {
            $statement = $db->prepare(
                'INSERT INTO availability_days (user_id, availability_date)
                 VALUES (?, ?)
                 ON CONFLICT (user_id, availability_date) DO NOTHING'
            );
        } else {
            $statement = $db->prepare(
                'DELETE FROM availability_days
                 WHERE user_id = ? AND availability_date = ?'
            );
        }

        $statement->execute([
            $_SESSION['user_id'],
            $in['availability_date']
        ]);

        respond(['message' => 'Availability updated successfully'], 200);
    } catch (PDOException $e) {
        respond(['error' => 'Database error'], 500);
    }
}