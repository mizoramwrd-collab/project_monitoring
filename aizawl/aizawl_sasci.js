import {
  Sasci_Project_Names,
  Sasci_Project_Details,
  Project_Details_Table,
  Fetch_Project_Name,
  Fetch_PD4Update,
  Update_Project_Details,
  Fetch_Project_Items,
  Fetch_Amt_WorkCategory
} from "./sasci_function.js";

$(window).on("load",function(){
  Project_Details_Table()

})

$("#b_sasci_sub_division_id").change(function () {
  var selectedDivision = $(this).val();
  if (selectedDivision) {
    Sasci_Project_Names(selectedDivision);
  } else {
    alert("Please select a division to view project names.");
  }
});

$("#sasciDetails").on("click", function (e) {
  e.preventDefault();
  let UpdateFormData = new FormData();
  var division = $("#b_division").val();
  var sub_division = $("#b_sasci_sub_division_id").val();
  var project_id = $("#b_sasci_project_name").val();
  var start_date = $("#b_start_date").val();
  var site_engineer = $("#b_site_engineer").val();
  var irrigation_area = $("#b_irrigation_area").val();
  var crops_grown = $("#b_crops_grown").val();
  var beneficiaries_count = $("#b_beneficiaries_zat").val();
  var beneficiaries_representative = $("#b_beneficiaries_representative").val();
  var beneficiaries_phone = $("#b_beneficiaries_phone").val();
  
  UpdateFormData.append("division", division);
  UpdateFormData.append("sub_division", sub_division)
  UpdateFormData.append("project_id", project_id);
  UpdateFormData.append("start_date", start_date);
  UpdateFormData.append("site_engineer", site_engineer);
  UpdateFormData.append("irrigation_area", irrigation_area);
  UpdateFormData.append("crops_grown", crops_grown);
  UpdateFormData.append("beneficiaries_count", beneficiaries_count);
  UpdateFormData.append(
    "beneficiaries_representative",
    beneficiaries_representative,
  );
  UpdateFormData.append("beneficiaries_phone", beneficiaries_phone);
  UpdateFormData.append("action", "sasci_project_details");
  Sasci_Project_Details(UpdateFormData);
});


$('#upd').on('click',function(){
  Fetch_Project_Name('for_third');
  $('#projectUpdateForm')[0].reset();
  $('#projectUpdateForm').addClass('d-none')

})

$('#update_sasciproject').on('change',function(){
  var p_name = $(this).val();
  $('#projectUpdateForm').removeClass('d-none')
  Fetch_PD4Update(p_name) //PD4 - Project Details For Update
})

$('#sasciUpdate').prop('disabled',true)
const myform = document.querySelector('#projectUpdateForm')
myform.addEventListener('input', (e)=>{
  $('#sasciUpdate').prop('disabled',false)
})


$('#sasciUpdate').on('click',function(e){
  e.preventDefault();
  let UpdateFormData = new FormData();
  var division = $("#division").val();
  var sub_division = $("#sub_division").val();
  var project_name = $("#p_name").val();
  var start_date = $("#start_date").val();
  var e_date = $("#e_date").val();
  var site_engineer = $("#site_engineer").val();
  var irrigation_area = $("#irrigation_area").val();
  var crops_grown = $("#crops_grown").val();
  var beneficiaries_count = $("#beneficiaries_zat").val();
  var beneficiaries_representative = $("#beneficiaries_representative").val();
  var beneficiaries_phone = $("#beneficiaries_phone").val();
  var p_id = $("#p_id").val();
  
  UpdateFormData.append("division", division);
  UpdateFormData.append("sub_division", sub_division)
  UpdateFormData.append("project_name", project_name);
  UpdateFormData.append("start_date", start_date);
  UpdateFormData.append("e_date", e_date);
  UpdateFormData.append("site_engineer", site_engineer);
  UpdateFormData.append("irrigation_area", irrigation_area);
  UpdateFormData.append("crops_grown", crops_grown);
  UpdateFormData.append("beneficiaries_count", beneficiaries_count);
  UpdateFormData.append(
    "beneficiaries_representative",
    beneficiaries_representative,
  );
  UpdateFormData.append("beneficiaries_phone", beneficiaries_phone);
  UpdateFormData.append("action", "update_project_details");
  UpdateFormData.append("p_id",p_id)
  Update_Project_Details(UpdateFormData);
})


$('#uwp').on("click", function(){
  Fetch_Project_Name('for_second');
  $('#sasci_show_on_item_selection').addClass('d-none')
  var today = new Date().toISOString().split("T")[0];
  $("#sasci_wp_date").val(today);

});

$('#sasci_wp_project_select').on("change", function(e){
  e.preventDefault();
  var p_id = $(this).val()
  Fetch_Project_Items(p_id)
  $('#sasci_show_on_item_selection').addClass('d-none')
  
})

$('#sasci_wp_project_item').on("change", function(e){
  e.preventDefault();
  var itemname = $(this).val();
  $('#sasci_show_on_item_selection').removeClass('d-none')
  Fetch_Amt_WorkCategory(itemname);


})

