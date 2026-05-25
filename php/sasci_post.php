<?php
header("Access-Control-Allow-Origin: *");
header('Content-Type: application/json');
require_once 'database.php'; // Include the database connection file
$conn = OpenConnection();

//POST Request

if ($_SERVER['REQUEST_METHOD'] === 'POST' && $_POST['action'] === 'sasci_project_details') {
    $start_date = $_POST['start_date'];
    $end_date = null; // Set end_date to null as it's not being sent from the frontend
    $site_engineer = $_POST['site_engineer'];
    $irri_potential_area = $_POST['irrigation_area'];
    $no_beneficiaries = $_POST['beneficiaries_count'];
    $benef_represent = $_POST['beneficiaries_representative'];
    $benef_represent_phone = $_POST['beneficiaries_phone'];
    $types_crops = $_POST['crops_grown'];
    $sub_div_id = $_POST['sub_division'];
    $project_id = $_POST['project_id'];
    $div_id = match ($_POST['division'] ?? ""){
        'Aizawl' => 1,
        'Champhai' => 2,
        'Kolasib' => 4,
        'Lunglei' => 5,
        default  =>null
    };
    
    $sql = "INSERT INTO public.sasci_division_project_detail(
            start_date, end_date, site_engineer, irri_potential_area, no_beneficiaries, benef_represent, 
            benef_represent_phone, types_crops, sub_div_id, div_id, project_id)
	        VALUES  (:start_date, :end_date,:site_engineer, :irri_potential_area, :beneficiaries_count, 
            :beneficiaries_representative, :beneficiaries_phone,:crops_grown, :sub_div_id, :div_id, :project_id)";
    $stmt = $conn->prepare($sql);
    $stmt->bindParam(':start_date', $start_date);
    $stmt->bindParam(':end_date', $end_date);
    $stmt->bindParam(':site_engineer', $site_engineer);
    $stmt->bindParam(':irri_potential_area', $irri_potential_area);
    $stmt->bindParam(':beneficiaries_count', $no_beneficiaries);
    $stmt->bindParam(':beneficiaries_representative', $benef_represent);
    $stmt->bindParam(':beneficiaries_phone', $benef_represent_phone);
    $stmt->bindParam(':crops_grown', $types_crops);
    $stmt->bindParam(':sub_div_id',$sub_div_id);
    $stmt->bindParam(':div_id',$div_id);
    $stmt->bindParam(':project_id',$project_id );
    if ($stmt->execute()) {
        echo json_encode(["message" => "Data inserted successfully"]);
    } else {
        echo json_encode(["error" => "Failed to insert data"]);
    }
} else if ($_SERVER['REQUEST_METHOD'] === 'POST' && $_POST['action'] === 'update_project_details') { 
    $start_date = $_POST['start_date'];
    $end_date = $_POST['e_date'];
    $site_engineer = $_POST['site_engineer'];
    $irri_potential_area = $_POST['irrigation_area'];
    $no_beneficiaries = $_POST['beneficiaries_count'];
    $benef_represent = $_POST['beneficiaries_representative'];
    $benef_represent_phone = $_POST['beneficiaries_phone'];
    $types_crops = $_POST['crops_grown'];
    $sub_div_id = $_POST['sub_division'];
    $project_id = $_POST['p_id'];
     $div_id = match ($_POST['division'] ?? ""){
        'Aizawl' => 1,
        'Champhai' => 2,
        'Kolasib' => 4,
        'Lunglei' => 5,
        default  =>null
    };

    $sql = "UPDATE public.sasci_division_project_detail
	        SET start_date=:start_date, end_date=:end_date, site_engineer=:site_engineer, irri_potential_area=:irri_potential_area, no_beneficiaries=:beneficiaries_count, 
            benef_represent=:beneficiaries_representative, benef_represent_phone=:beneficiaries_phone, types_crops=:crops_grown, sub_div_id=:sub_div_id, div_id=:div_id, project_id=:project_id
	        WHERE project_id=:project_id";
    

    
    $stmt = $conn->prepare($sql);
    $stmt->bindParam(':start_date', $start_date);
    $stmt->bindParam(':end_date', $end_date);
    $stmt->bindParam(':site_engineer', $site_engineer);
    $stmt->bindParam(':irri_potential_area', $irri_potential_area);
    $stmt->bindParam(':beneficiaries_count', $no_beneficiaries);
    $stmt->bindParam(':beneficiaries_representative', $benef_represent);
    $stmt->bindParam(':beneficiaries_phone', $benef_represent_phone);
    $stmt->bindParam(':crops_grown', $types_crops);
    $stmt->bindParam(':sub_div_id',$sub_div_id);
    $stmt->bindParam(':div_id',$div_id);
    $stmt->bindParam(':project_id',$project_id );
    if ($stmt->execute()) {
        echo json_encode(["message" => "Data Update successfully"]);
    } else {
        echo json_encode(["error" => "Failed to insert data"]);
    }
} 
