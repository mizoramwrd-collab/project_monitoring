<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, X-Requested-With");
header('Content-Type: application/json');
require_once 'database.php'; // Include the database connection file
$conn = OpenConnection();



if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $division = $_POST['division'];
    $entry_date = $_POST['entry_date'];
    $item_id = $_POST['item_id'];
    $work_done = $_POST['work_done'];
    $work_progress = $_POST['work_progress'];
    $progress_id = $_POST['progress_id'];
    $wp_exp = $_POST['wp_exp'];

    // Handle file uploads
    try {
        $thlalak_images = [];
        if (isset($_FILES['thlalak_images'])) {
            Data_Insertion($conn, $division, $entry_date, $item_id, $work_done, $work_progress, $progress_id,$wp_exp);
            foreach ($_FILES['thlalak_images']['tmp_name'] as $key => $tmp_name) {
                $file_name = basename($_FILES['thlalak_images']['name'][$key]);
                $target_dir = "D:/Project Monitoring Images/pmksy/$division/"; // Ensure this directory exists and is writable
                //$target_dir = "../image/pmksy/$division/"; // Ensure this directory exists and is writable
                $target_file = $target_dir . date('d-m-Y') . "_" . $file_name; // Create a unique file name
                if (!is_dir($target_dir)) {
                    mkdir($target_dir, 0777, true); // Create the directory if it doesn't exist
                    if (move_uploaded_file($tmp_name, $target_file)) {
                        $thlalak_images[] = $target_file; // Store the path of the uploaded file
                        $image_path = str_replace('\\', '/', $target_file);
                        $image_path = preg_replace('/\s+/', '', $image_path); // careful
                        $image_path = trim($image_path);
                        Image_Insertion($conn, $progress_id, $image_path);
                    } else {
                        echo json_encode(['status' => 'error', 'message' => 'Failed to upload file: ' . $file_name]);
                    }
                } else {
                    if (move_uploaded_file($tmp_name, $target_file)) {
                        $thlalak_images[] = $target_file; // Store the path of the uploaded file
                        $image_path = str_replace('\\', '/', $target_file);
                        $image_path = preg_replace('/\s+/', '', $image_path); // careful
                        $image_path = trim($image_path);
                        Image_Insertion($conn, $progress_id, $image_path);
                    }else {
                        echo json_encode(['status' => 'error', 'message' => 'Failed to upload file: ' . $file_name]);
                    }
                }
            }
            echo json_encode(['status' => 'success']);
        }
    } catch (Exception $e) {
        echo json_encode(['status' => 'error', 'message' => 'File upload error: ' . $e->getMessage()]);
    }
}

//Data Insertion
function Data_Insertion(PDO $conn, string $division, string $entry_date, string $item_id, string $work_done, string $work_progress, string $progress_id, string $wp_exp)
{
    try {
        $stmt = $conn->prepare('INSERT INTO public.pmksy_work_progress(div_id, item_id, date, work_progress_detail, progress_id, work_done_percent, expenditure)
	    VALUES (:div_id,:item_id,:date,:work_progress_details,:progress_id,:work_done,:wp_exp)');
        $stmt->bindParam(':div_id', $division);
        $stmt->bindParam(':item_id', $item_id);
        $stmt->bindParam(':date', $entry_date);
        $stmt->bindParam(':work_done', $work_done);
        $stmt->bindParam(':work_progress_details', $work_progress);
        $stmt->bindParam(':progress_id', $progress_id);
        $stmt->bindParam(':wp_exp', $wp_exp);
        $stmt->execute();
    } catch (PDOException $e) {
        echo json_encode(['status' => 'error', 'message' => 'Data Insert error: ' . $e->getMessage()]);
        exit;
    }
}


function Image_Insertion(PDO $conn, string $progress_id, string $image_path)
{
    try {
        $stmt = $conn->prepare('INSERT INTO public.pmksy_progress_pic(progress_id, pic_url) VALUES (:progress_id,:image_path)');
        $stmt->bindParam(':progress_id', $progress_id);
        $stmt->bindParam(':image_path', $image_path);
        $stmt->execute();
    } catch (PDOException $e) {
        echo json_encode(['status' => 'error', 'message' => 'Image Insert error: ' . $e->getMessage()]);
        exit;
    }
}
