<?php

function OpenConnection()
{
    $db_host = '164.100.149.59';
    $db_user = 'postgres';
    $db_pass = 'mzadmin';
    $dbname = 'pmksy_sasci';
    $db_port = 5432;

    try {
        $dsn = "pgsql:host=$db_host;port=$db_port;dbname=$dbname";
        $pdo = new PDO($dsn, $db_user, $db_pass);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION); // Set error mode to exception

        //echo "Successfully connected to PostgreSQL database using PDO.\n";

        // Perform database operations here (e.g., $pdo->query(), $pdo->prepare(), $pdo->execute())

    } catch (PDOException $e) {
        echo "Error: " . $e->getMessage() . "\n";
        exit;
    }

    return $pdo;
}
