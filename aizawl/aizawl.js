import {
  PMKSYDetails,
  Fetch_Project_Details,
  Update_PMKSY_Details,
  Fetch_PMKSY_Details,
  Work_Progress_Details,
  Fetch_Project_Items,
  Fetch_Items_Cat_Amount,
  WP_Update,
  Project_Items_Details
} from "./aizawl_function.js";

$(window).on("load", function () {
  Fetch_PMKSY_Details();
  var today = new Date().toISOString().split("T")[0];
  $("#wp_date").val(today);
  Work_Progress_Details("Aizawl");
  Project_Items_Details('Aizawl');
});

$("#pmksyDetails").click(function (event) {
  event.preventDefault(); // Prevent form submission
  var div_id = 1;
  var project_id = $("#project_id").val();
  var start_date = $("#start_date").val();
  var site_engineer = $("#site_engineer").val();
  var irrigation_area = $("#irrigation_area").val();
  var crops_grown = $("#crops_grown").val();
  var beneficiaries_count = $("#beneficiaries_count").val();
  var beneficiaries_representative = $("#beneficiaries_representative").val();
  var beneficiaries_phone = $("#beneficiaries_phone").val();
  PMKSYDetails(
    div_id,
    project_id,
    start_date,
    site_engineer,
    irrigation_area,
    crops_grown,
    beneficiaries_count,
    beneficiaries_representative,
    beneficiaries_phone,
  );
});

$("#update_project").on("change", function () {
  var selectedProjectId = $(this).val();
  Fetch_Project_Details(selectedProjectId);
});

$("#u_pmksyDetail").prop("disabled", true); // Disable the update button initially

$("#updateForm").on("input", (e) => {
  e.preventDefault();
  $("#u_pmksyDetail").prop("disabled", false); // Enable the update button when any input changes
});

$("#u_pmksyDetail").click(function (event) {
  event.preventDefault();
  var u_1 = $("#u_project_id").val();
  var u_2 = $("#u_start_date").val();
  var u_3 = $("#u_end_date").val();
  var u_4 = $("#u_site_engineer").val();
  var u_5 = $("#u_irrigation_area").val();
  var u_6 = $("#u_crops_grown").val();
  var u_7 = $("#u_beneficiaries_zat").val();
  var u_8 = $("#u_beneficiaries_representative").val();
  var u_9 = $("#u_beneficiaries_phone").val();
  console.log(u_1, u_2, u_3, u_4, u_5, u_6, u_7, u_8, u_9);

  //Call the update function (you need to implement this function in aizawl_function.js)
  if (u_1 && u_2 && u_3 && u_4 && u_5 && u_6 && u_7 && u_8 && u_9) {
    Update_PMKSY_Details(u_1, u_2, u_3, u_4, u_5, u_6, u_7, u_8, u_9);
  } else {
    alert("Please fill all the fields before updating.");
  }
});

$("#wp_project_select").change(function () {
  var selectedProject = $(this).val();
  if (selectedProject) {
    Fetch_Project_Items(selectedProject);
  } else {
    alert("Please select a project to view work progress details.");
  }
});

$("#wp_project_item").change(function () {
  var selectedProjectItemID = $(this).val();
  Fetch_Items_Cat_Amount(selectedProjectItemID);
  Fetch_Project_ID()
});


$("#workProgressForm").on("submit", function (e) {
  e.preventDefault();
  let progressformData = new FormData();
  var division = $("#wp_division").val();
  var entry_date = $("#wp_date").val();
  var project_id = $("#wp_project_select").val();
  var item_id = $("#wp_project_item").val();
  var work_done = $("#wp_work_done").val();
  var work_progress = $("#wp_work_progress").val();
  var progress_id = $('#progress_id').val();
  var wp_exp = $("#wp_exp").val();
  progressformData.append("division", division);
  progressformData.append("entry_date", entry_date);
  progressformData.append("project_id", project_id);
  progressformData.append("item_id", item_id);
  progressformData.append("work_done", work_done);
  progressformData.append("work_progress", work_progress);
  progressformData.append("progress_id",progress_id)
  progressformData.append("wp_exp",wp_exp)
    var thlalakFiles = $("#wp_thlalak")[0].files;
    for (let i = 0; i < thlalakFiles.length; i++) {
      progressformData.append("thlalak_images[]", thlalakFiles[i]);
    }
    WP_Update(progressformData);
});


$("#wp_thlalak").on("change",function(e){
  e.preventDefault();
  if(this.files.length >3){
    $("#limit-3").removeClass('d-none')
    $("#wp_submit").prop("disabled", true);
  }else{
    $("#limit-3").addClass('d-none')
    $("#wp_submit").prop("disabled", false);
  }
})


$('#pmksy_project').on('change',function(){
  $(".section").removeClass('d-none')
})


async function Fetch_Project_ID(){
  await $.getJSON("https://mzwris.mizoram.gov.in/project-monitoring/php/pmksy.php",{
    action : 'check_progress_id'
  },function(data){
    if(data.length===0){
      $('#progress_id').val(1)
    }else{
      var p_id = data[0].progress_id
      $('#progress_id').val(p_id+1) 
    }
    
  })
}

$('#aizawl_project_name').on('change', function() {
  var selectedProject = $(this).val();
  if(selectedProject=='101'){
    Progress_Graph('Khawhnuai MIP, Sihphir')
  }else if(selectedProject=='102'){
    Progress_Graph('Lahmun Zau MIP, Phaizau')
  }else if(selectedProject=='103'){
    Progress_Graph('Tuivawl MIP, Sihfa')
  }else if(selectedProject=='104'){
    Progress_Graph('Rawkai Ph-II MIP, Tlungvel')
  }else{
    Progress_Graph('Tuikual MIP, Lungchhuan')
  }
});
