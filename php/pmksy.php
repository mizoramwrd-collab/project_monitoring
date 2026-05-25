<?php
header("Access-Control-Allow-Origin: *");
require_once 'database.php'; // Include the database connection file
$conn = OpenConnection();

// POST REQUEST
if ($_SERVER['REQUEST_METHOD'] === 'POST' && $_POST['action'] === 'pmksy_details') {
    // Retrieve form data
    $div_id = $_POST['div_id'];
    $project_id = $_POST['project_id'];
    $start_date = $_POST['start_date'];
    $end_date = null; // Set end_date to null as it's not being sent from the frontend
    $site_engineer = $_POST['site_engineer'];
    $irrigation_area = $_POST['irrigation_area'];
    $crops_grown = $_POST['crops_grown'];
    $beneficiaries_count = $_POST['beneficiaries_count'];
    $beneficiaries_representative = $_POST['beneficiaries_representative'];
    $beneficiaries_phone = $_POST['beneficiaries_phone'];

    // Validate required fields
    if (
        empty($div_id) || empty($project_id) || empty($start_date) || empty($site_engineer) ||
        empty($crops_grown) || empty($beneficiaries_count) || empty($beneficiaries_representative) || empty($beneficiaries_phone)
    ) {
        echo "Please fill all the required fields.";
        exit;
    } else if (empty($irrigation_area)) {
        $irrigation_area = null; // Set irrigation_area to null if it's empty 
        Insert_Into_PMKSY_Details($conn, $div_id, $project_id, $start_date, $end_date, $site_engineer, $irrigation_area, $crops_grown, $beneficiaries_count, $beneficiaries_representative, $beneficiaries_phone);
    } else {
        Insert_Into_PMKSY_Details($conn, $div_id, $project_id, $start_date, $end_date, $site_engineer, $irrigation_area, $crops_grown, $beneficiaries_count, $beneficiaries_representative, $beneficiaries_phone);
    }
} else if ($_SERVER['REQUEST_METHOD'] === 'POST' && $_POST['action'] === 'update_pmksy_details') {
    // Retrieve form data for updating project details
    $project_id = $_POST['project_id'];
    $start_date = $_POST['start_date'];
    $end_date = $_POST['end_date'];
    $site_engineer = $_POST['site_engineer'];
    $irrigation_area = $_POST['irrigation_area'];
    $crops_grown = $_POST['crops_grown'];
    $beneficiaries_count = $_POST['beneficiaries_count'];
    $beneficiaries_representative = $_POST['beneficiaries_representative'];
    $beneficiaries_phone = $_POST['beneficiaries_phone'];
    Update_PMKSY_Details($conn, $project_id, $start_date, $end_date, $site_engineer, $irrigation_area, $crops_grown, $beneficiaries_count, $beneficiaries_representative, $beneficiaries_phone);
}

/**
 * Insert PMKSY project details.
 *
 * @param PDO $conn
 * @param string $div_id
 * @param string $project_id
 * @param string $start_date
 * @param string|null $end_date
 * @param string $site_engineer
 * @param string|null $irrigation_area
 * @param string $crops_grown
 * @param string $beneficiaries_count
 * @param string $beneficiaries_representative
 * @param string $beneficiaries_phone
 * @return void
 */
function Insert_Into_PMKSY_Details(PDO $conn, string $div_id, string $project_id, string $start_date, ?string $end_date, string $site_engineer, ?string $irrigation_area, string $crops_grown, string $beneficiaries_count, string $beneficiaries_representative, string $beneficiaries_phone): void
{
    try {
        $stmt = $conn->prepare('INSERT INTO public.pmksy_division_project_detail (div_id,project_id,start_date,end_date,site_engineer,irri_potential_area,
        no_of_beneficiaries,beneficiaries_representative_name,beneficiaries_prepresentative_phone,types_of_crops_grown) 
        VALUES (:div_id,:project_id,:start_date,:end_date,:site_engineer,:irrigation_area,:beneficiaries_count,:beneficiaries_representative,:beneficiaries_phone,:crops_grown)');
        $stmt->bindParam(':div_id', $div_id);
        $stmt->bindParam(':project_id', $project_id);
        $stmt->bindParam(':start_date', $start_date);
        $stmt->bindParam(':end_date', $end_date);
        $stmt->bindParam(':site_engineer', $site_engineer);
        $stmt->bindParam(':irrigation_area', $irrigation_area);
        $stmt->bindParam(':beneficiaries_count', $beneficiaries_count);
        $stmt->bindParam(':beneficiaries_representative', $beneficiaries_representative);
        $stmt->bindParam(':beneficiaries_phone', $beneficiaries_phone);
        $stmt->bindParam(':crops_grown', $crops_grown);
        $stmt->execute();
        echo "success";
    } catch (PDOException $e) {
        echo "Error: " . $e->getMessage();
        exit;
    }
}

// GET REQUEST
if ($_SERVER['REQUEST_METHOD'] === 'GET' && $_GET['action'] === 'fetch_project_details') {
    $project_id = $_GET['project_id'];
    try {
        $stmt = $conn->prepare('SELECT * FROM public.pmksy_division_project_detail WHERE project_id = :project_id');
        $stmt->bindParam(':project_id', $project_id);
        $stmt->execute();
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        if ($result) {
            header('Content-Type: application/json');
            echo json_encode([$result]);
        } else {
            echo json_encode([]);
        }
    } catch (PDOException $e) {
        echo "Error: " . $e->getMessage();
        exit;
    }
} else if ($_SERVER['REQUEST_METHOD'] === 'GET' && $_GET['action'] === 'fetch_pmksy_details') {
    try {
        $stmt = $conn->prepare('SELECT * FROM public.pmksy_div_project_detail_view');
        $stmt->execute();
        $results = $stmt->fetchAll(PDO::FETCH_ASSOC);
        header('Content-Type: application/json');
        echo json_encode($results);
    } catch (PDOException $e) {
        echo "Error: " . $e->getMessage();
        exit;
    }
} else if ($_SERVER['REQUEST_METHOD'] === 'GET' && $_GET['action'] === 'fetch_work_progress_details') {
    $division = $_GET['division'];
    try {
        $stmt = $conn->prepare('SELECT p_id,p_name FROM public.pmksy_div_project_detail_view where div_name=:division');
        $stmt->bindParam(':division', $division);
        $stmt->execute();
        $results = $stmt->fetchAll(PDO::FETCH_ASSOC);
        header('Content-Type: application/json');
        echo json_encode($results);
    } catch (PDOException $e) {
        echo "Error: " . $e->getMessage();
        exit;
    }
} else if ($_SERVER['REQUEST_METHOD'] === 'GET' && $_GET['action'] === 'fetch_project_items') {
    $project_id = $_GET['project_id'];
    try {
        $stmt = $conn->prepare('SELECT * FROM public.pmksy_item where pid=:project_id');
        $stmt->bindParam(':project_id', $project_id);
        $stmt->execute();
        $results = $stmt->fetchAll(PDO::FETCH_ASSOC);
        header('Content-Type: application/json');
        echo json_encode($results);
    } catch (PDOException $e) {
        echo "Error: " . $e->getMessage();
        exit;
    }
} else if ($_SERVER['REQUEST_METHOD'] === 'GET' && $_GET['action'] === 'fetch_items_cat_amount') {
    $item_id = $_GET['item_id'];
    try {
        $stmt = $conn->prepare('SELECT * FROM public.pmksy_item where item_id=:item_id');
        $stmt->bindParam(':item_id', $item_id);
        $stmt->execute();
        $results = $stmt->fetchAll(PDO::FETCH_ASSOC);
        header('Content-Type: application/json');
        echo json_encode($results);
    } catch (PDOException $e) {
        echo "Error: " . $e->getMessage();
        exit;
    }
} else if ($_SERVER['REQUEST_METHOD'] === 'GET' && $_GET['action'] === 'check_progress_id') {
    try {
        $stmt = $conn->prepare('SELECT progress_id FROM public.pmksy_work_progress ORDER BY progress_id desc limit 1');
        $stmt->execute();
        $results = $stmt->fetchAll(PDO::FETCH_ASSOC);
        header('Content-Type: application/json');
        echo json_encode($results);
    } catch (PDOException $e) {
        echo "Error: " . $e->getMessage();
        exit;
    }
} else if ($_SERVER['REQUEST_METHOD'] === 'GET' && $_GET['action'] === 'fetch_project_items_details') {
    try {
        $stmt = $conn->prepare('SELECT p_name,item_name,qty,unit,works_category,amount FROM public.pmksy_items_details_view where division=:division order by p_id');
        $stmt->bindParam(':division', $_GET['division']);
        $stmt->execute();
        $results = $stmt->fetchAll(PDO::FETCH_ASSOC);
        header('Content-Type: application/json');
        echo json_encode($results);
    } catch (PDOException $e) {
        echo "Error: " . $e->getMessage();
        exit;
    }
}

function Update_PMKSY_Details(PDO $conn, string $project_id, string $start_date, string $end_date, string $site_engineer, ?string $irrigation_area, string $crops_grown, string $beneficiaries_count, string $beneficiaries_representative, string $beneficiaries_phone): void
{
    try {
        $stmt = $conn->prepare('UPDATE public.pmksy_division_project_detail SET start_date = :start_date, end_date = :end_date, site_engineer = :site_engineer,
        irri_potential_area = :irrigation_area, types_of_crops_grown = :crops_grown, no_of_beneficiaries = :beneficiaries_count,
        beneficiaries_representative_name = :beneficiaries_representative, beneficiaries_prepresentative_phone = :beneficiaries_phone
        WHERE project_id = :project_id');
        $stmt->bindParam(':project_id', $project_id);
        $stmt->bindParam(':start_date', $start_date);
        $stmt->bindParam(':end_date', $end_date);
        $stmt->bindParam(':site_engineer', $site_engineer);
        $stmt->bindParam(':irrigation_area', $irrigation_area);
        $stmt->bindParam(':crops_grown', $crops_grown);
        $stmt->bindParam(':beneficiaries_count', $beneficiaries_count);
        $stmt->bindParam(':beneficiaries_representative', $beneficiaries_representative);
        $stmt->bindParam(':beneficiaries_phone', $beneficiaries_phone);
        if ($stmt->execute()) {
            echo "success";
        } else {
            echo "Failed to update project details.";
        }
    } catch (PDOException $e) {
        echo "Error: " . $e->getMessage();
        exit;
    }
}
