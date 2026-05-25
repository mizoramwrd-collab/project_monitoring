<?php
header('Content-Type: application/json'); // Set the content type to JSON
require_once 'database.php'; // Include the database connection file
$conn = OpenConnection();

if($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['username']) && isset($_POST['password'])) {
    $username = $_POST['username'];
    $password = $_POST['password'];
    echo json_encode(['success' => true, 'message' => 'Login successful', 'username' => $username]);
    // if($username === 'aizawl') {
    //     $url = 'https://mzwris.mizoram.gov.in/project-monitoring/aizawl/aizawl_pmksy.html';
    //     User_Validation($conn, $username, $password, $url);
    // }
}

function User_Validation(PDO $conn, string $username, string $password, string $url) {
       // Validate credentials (replace with actual validation logic)
    try{
        $stmt = $conn->prepare('SELECT * FROM users WHERE username = :username AND password = :password');
        $stmt->execute(['username' => $username, 'password' => $password]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($user) {
            echo json_encode(['success' => true, 'url' => $url]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Invalid username or password']);
        }

    }catch(Exception $e){
        echo json_encode(['success' => false, 'message' => 'An error occurred: ' . $e->getMessage()]);
        exit;
    }
}
