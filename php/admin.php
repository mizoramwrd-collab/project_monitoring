<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, X-Requested-With");
header('Content-Type: application/json');
require_once 'database.php'; // Include the database connection file
$conn = OpenConnection();

if ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($_GET['p_name'])) {
    $p_name = $_GET['p_name'];
    try {
        $stmt = $conn->prepare('SELECT p_name,item_name,"work_done_percent" FROM public.pmksy_div_work_progress_view WHERE p_name = :p_name');
        $stmt->bindParam(':p_name', $p_name, PDO::PARAM_STR);
        $stmt->execute();
        $result = $stmt->fetchAll(PDO::FETCH_ASSOC);
        if ($result) {
            echo json_encode($result);
        } else {
            echo json_encode([]);
        }
    } catch (Exception $e) {
        echo json_encode(['status' => 'error', 'message' => 'Database error: ' . $e->getMessage()]);
    }
}else if ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($_GET['pid'])){
    $pid = $_GET['pid'];
    try{
        $stmt = $conn->prepare('SELECT item_name,amount FROM public.pmksy_item where pid=:pid');
        $stmt->bindParam(':pid', $pid, PDO::PARAM_STR);
        $stmt->execute();
        $result = $stmt->fetchAll(PDO::FETCH_ASSOC);
        if ($result) {
            echo json_encode($result);
        } else {
            echo json_encode([]);
        }
    } catch (Exception $e) {
        echo json_encode(['status' => 'error', 'message' => 'Database error: ' . $e->getMessage()]);
    }
}