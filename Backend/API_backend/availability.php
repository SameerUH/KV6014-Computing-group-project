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
    
try
{
    $statement = getDB()-> prepare('SELECT id, day_of_week, start_time, end_time
     FROM availability 
     WHERE user_id = ?
     order by day_of_week, start_time');

     $statement ->execute([$_SESSION['user_id']]);
     $availability = $statement->fetchAll(PDO::FETCH_ASSOC);

     respond(['availability' => $availability], 200);
}
catch (PDOException $e) {
    respond(['error' => 'Database error'], 500);
}
}
// using PUT rather than POST as we are just updating the availability. User can sumbit multiple entries at once.
if ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    $in = jsonInput();

    if (!isset($in['availability']) || !is_array($in['availability'])) {
        respond(['error' => 'Invalid input'], 400);
    }
    if (count($in['availability']) > 14) {
        respond(['error' => 'entered too many availability entries'], 400);
    }
    // 0 = monday and 6 = sunday
    $validDays = [0, 1, 2, 3, 4, 5, 6];
    

    // loop through the entries and check each one
    foreach ($in['availability'] as $key =>$entry) {
        if (!is_array($entry) || !isset($entry['day_of_week'], $entry['start_time'], $entry['end_time'])) {
            respond(['error' => 'Availability entry is missing required fields'], 400);
        }
        if (!in_array($entry['day_of_week'], $validDays, true)) {
            respond(['error' => 'Enter valid day of week'], 400);
        }
        if (!is_string($entry['start_time']) || !is_string($entry['end_time'])) {
            respond(['error' => 'start time and end time must be valid strings'], 400);
        }
        // using regex to validate time format, the correct format for the system is hh.mm in 24 hour format
        if (!preg_match('/^([01][0-9]|2[0-3]):[0-5][0-9]$/D', $entry['start_time']) || 
            !preg_match('/^([01][0-9]|2[0-3]):[0-5][0-9]$/D', $entry['end_time'])) {
                respond(['error' => 'start time and end time must be valid time format (HH:MM)'], 400);
                }
            
        if ($entry['start_time'] >= ($entry['end_time'])) {
            respond(['error' => 'start time must be before end time'], 400);
        }
    }
    foreach ($in['availability'] as $key => $entry) {
        foreach ($in['availability'] as $compareKey => $compareEntry) {
            if ($key === $compareKey) {
                continue; 
            }

            if ($entry['day_of_week'] === $compareEntry['day_of_week'] &&
                $entry['start_time'] === $compareEntry['start_time'] &&
                $entry['end_time'] === $compareEntry['end_time']) {
                respond(['error' => 'Duplicate availability entry found'], 400);
            }
            if ($entry['day_of_week'] === $compareEntry['day_of_week'] &&
                $entry['start_time'] < $compareEntry['end_time'] &&
                $entry['end_time'] > $compareEntry['start_time']) {
                respond(['error' => ' availabilities overlap with each other'], 400);
            }
        }
}
        
try {
    $db = getDB();
    $db->beginTransaction();

    $deleteStatement = $db->prepare('DELETE FROM availability WHERE user_id = ?');
    $deleteStatement->execute([$_SESSION['user_id']]);
    $addstatement = $db->prepare('INSERT INTO availability (user_id, day_of_week, start_time, end_time) VALUES (?, ?, ?, ?)');

    foreach ($in['availability'] as $entry) {
        $addstatement->execute([$_SESSION['user_id'], $entry['day_of_week'], $entry['start_time'], $entry['end_time']]);
    }

    $db->commit();
    respond(['message' => 'Availability updated successfully'], 200);


} catch (PDOException $e) {
    if (isset($db) && $db->inTransaction()) {
        $db->rollBack();
    }
    respond(['error' => 'Database error'], 500);
}

}
    