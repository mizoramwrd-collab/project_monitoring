<?php
header("Access-Control-Allow-Origin: *");
header('Content-Type: application/json');
require_once 'database.php'; // Include the database connection file
$conn = OpenConnection();

//GET Request
if ($_SERVER['REQUEST_METHOD'] === 'GET' && $_GET['action'] === 'sasci_projects_names') {
    try {
        if (isset($_GET['division_id'])) {
            $division_id = $_GET['division_id'];
            $sql = "SELECT * FROM public.sasci_project where subdiv_id= :division_id";
            $stmt = $conn->prepare($sql);
            $stmt->bindParam(':division_id', $division_id, PDO::PARAM_STR);
            $stmt->execute();
            $projects = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode($projects);
        } else {
            echo json_encode([]);
        }
    } catch (Exception $e) {
        echo json_encode(["error" => $e->getMessage()]);
    }
} else if ($_SERVER['REQUEST_METHOD'] === 'GET' && $_GET['action'] === 'fetch_project__details') {
    try {
        $sql = "SELECT * FROM public.sasci_sub_div_project_detail_view";
        $stmt = $conn->prepare($sql);
        $stmt->execute();
        $projects = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode($projects);
    } catch (Exception $e) {
        echo json_encode(["error" => $e->getMessage()]);
    }
} else if ($_SERVER['REQUEST_METHOD'] === 'GET' && $_GET['action'] === 'fetch_p_name') {
    try {
        $sql = "SELECT p_id,p_name FROM public.sasci_sub_div_project_detail_view";
        $stmt = $conn->prepare($sql);
        $stmt->execute();
        $projects = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode($projects);
    } catch (Exception $e) {
        echo json_encode(["error" => $e->getMessage()]);
    }
} else if ($_SERVER['REQUEST_METHOD'] === 'GET' && $_GET['action'] === 'fetch_pd4update') {
    $p_name = $_GET['p_name'];
    try {
        $sql = "SELECT * FROM public.sasci_sub_div_project_detail_view where p_name=:p_name";
        $stmt = $conn->prepare($sql);
        $stmt -> bindParam(':p_name',$p_name);
        $stmt->execute();
        $prj_upd = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode($prj_upd);
    } catch (Exception $e) {
        echo json_encode(["error" => $e->getMessage()]);
    }
} else if ($_SERVER['REQUEST_METHOD'] === 'GET' && $_GET['action'] === 'fetch_p_items') {
    $p_id = $_GET['p_id'];
    try {
        $sql = "SELECT project_id,item_name FROM public.sasci_item where project_id=:p_id";
        $stmt = $conn->prepare($sql);
        $stmt -> bindParam(':p_id',$p_id);
        $stmt->execute();
        $projects = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode($projects);
    } catch (Exception $e) {
        echo json_encode(["error" => $e->getMessage()]);
    }
}else if ($_SERVER['REQUEST_METHOD'] === 'GET' && $_GET['action'] === 'fetch_item_amt_cat') {
    $item_name = $_GET['item_name'];
    try {
        $sql = "SELECT work_category,amt FROM public.sasci_item where item_name=:item_name";
        $stmt = $conn->prepare($sql);
        $stmt -> bindParam(':item_name',$item_name);
        $stmt->execute();
        $projects = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode($projects);
    } catch (Exception $e) {
        echo json_encode(["error" => $e->getMessage()]);
    }
}


