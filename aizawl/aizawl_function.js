function PMKSYDetails(
  div_id,
  project_id,
  start_date,
  site_engineer,
  irrigation_area,
  crops_grown,
  beneficiaries_count,
  beneficiaries_representative,
  beneficiaries_phone,
) {
  $.ajax({
    url: "https://mzwris.mizoram.gov.in/project-monitoring/php/pmksy.php",
    type: "POST",
    data: {
      action: "pmksy_details",
      div_id: div_id,
      project_id: project_id,
      start_date: start_date,
      site_engineer: site_engineer,
      irrigation_area: irrigation_area,
      crops_grown: crops_grown,
      beneficiaries_count: beneficiaries_count,
      beneficiaries_representative: beneficiaries_representative,
      beneficiaries_phone: beneficiaries_phone,
    },
    success: function (response) {
      if (response.trim() === "success") {
        alert("Data inserted successfully!");
        $("#projectDetailsForm")[0].reset(); // Reset the form after successful submission
      } else {
        alert("Error: " + response);
      }
    },
    error: function (xhr, status, error) {
      alert("An error occurred: " + error);
    },
  });
}

function Fetch_Project_Details(project_id) {
  $.getJSON(
    "https://mzwris.mizoram.gov.in/project-monitoring/php/pmksy.php",
    { action: "fetch_project_details", project_id: project_id },
    function (data) {
      if (data.length > 0) {
        $("#u_project_id").val(data[0].project_id);
        $("#u_start_date").val(data[0].start_date);
        $("#u_end_date").val(data[0].end_date);
        $("#u_site_engineer").val(data[0].site_engineer);
        $("#u_irrigation_area").val(data[0].irri_potential_area);
        $("#u_crops_grown").val(data[0].types_of_crops_grown);
        $("#u_beneficiaries_zat").val(data[0].no_of_beneficiaries);
        $("#u_beneficiaries_representative").val(
          data[0].beneficiaries_representative_name,
        );
        $("#u_beneficiaries_phone").val(
          data[0].beneficiaries_prepresentative_phone,
        );
        $("#updateForm").removeClass("d-none"); // Show the update form
      } else {
        $("#updateForm").addClass("d-none");
        alert("No data found for the selected project.");
      }
    },
  );
}

function Update_PMKSY_Details(
  project_id,
  start_date,
  end_date,
  site_engineer,
  irrigation_area,
  crops_grown,
  beneficiaries_count,
  beneficiaries_representative,
  beneficiaries_phone,
) {
  $.ajax({
    url: "https://mzwris.mizoram.gov.in/project-monitoring/php/pmksy.php",
    type: "POST",
    data: {
      action: "update_pmksy_details",
      project_id: project_id,
      start_date: start_date,
      end_date: end_date,
      site_engineer: site_engineer,
      irrigation_area: irrigation_area,
      crops_grown: crops_grown,
      beneficiaries_count: beneficiaries_count,
      beneficiaries_representative: beneficiaries_representative,
      beneficiaries_phone: beneficiaries_phone,
    },
    success: function (response) {
      if (response.trim() === "success") {
        alert("Data updated successfully!");
        window.location.reload(); // Reload the page to reflect changes
      } else {
        alert("Error: " + response);
      }
    },
    error: function (xhr, status, error) {
      alert("An error occurred: " + error);
    },
  });
}

function Fetch_PMKSY_Details() {
  $.getJSON(
    "https://mzwris.mizoram.gov.in/project-monitoring/php/pmksy.php",
    { action: "fetch_pmksy_details" },
    function (data) {
      console.log(data)
      var tableBody = $("#pmksy_details_table");
      tableBody.empty(); // Clear existing data
      $.each(data, function (index, item) {
        var row =
          "<tr>" +
          "<td>" +
          item.p_name +
          "</td>" +
          "<td>" +
          item.start_date +
          "</td>" +
          "<td>" +
          item.end_date +
          "</td>" +
          "<td>" +
          item.site_engineer +
          "</td>" +
          "<td>" +
          item.irri_potential_area +
          "</td>" +
          "<td>" +
          item.types_of_crops_grown +
          "</td>" +
          "<td>" +
          item.no_of_beneficiaries +
          "</td>" +
          "<td>" +
          item.beneficiaries_representative_name +
          "</td>" +
          "<td>" +
          item.phone_no +
          "</td>" +
          "</tr>";
        tableBody.append(row);
      });
    },
  );
}

function Work_Progress_Details(division) {
  $.getJSON(
    "https://mzwris.mizoram.gov.in/project-monitoring/php/pmksy.php",
    { action: "fetch_work_progress_details", division: division },
    function (data) {
      var wp_select = $("#wp_project_name");
      wp_select.empty(); // Clear existing data
      var defaultOption = "<option selected disabled>Select Project</option>";
      wp_select.append(defaultOption);
      $.each(data, function (index, item) {
        var option =
          "<option value='" + item.p_id + "'>" + item.p_name + "</option>";
        wp_select.append(option);
      });
    },
  );
}

function Fetch_Project_Items(project_id) {
  
  var pi_select = $("#wp_project_item_name");
  $.getJSON(
    "https://mzwris.mizoram.gov.in/project-monitoring/php/pmksy.php",
    { action: "fetch_project_items", project_id: project_id },
    function (data) {
      if (data.length === 0) {
        pi_select.empty(); // Clear existing data
        var d_Option = "<option selected disabled>No Items Available</option>";
        pi_select.append(d_Option);
        $('#wp_work_category_amount').addClass('d-none');
      } else {
        pi_select.empty(); // Clear existing data
        var d_Option = "<option selected disabled>Select Items</option>";
        pi_select.append(d_Option);
        $.each(data, function (index, item) {
          var option =
            "<option value='" + item.item_id + "'>" + item.item_name + "</option>";
          pi_select.append(option);
        });

      }
    },
  );
}

function Fetch_Items_Cat_Amount(item_id) {
  $.getJSON(
    "https://mzwris.mizoram.gov.in/project-monitoring/php/pmksy.php",
    { action: "fetch_items_cat_amount", item_id: item_id },
    function (data) {
      if (data.length > 0) {
        $("#wp_work_category").val(data[0].works_category);
        $("#wp_work_amount").val(data[0].amount);
      }
    },
  );
}

function WP_Update(formData) {
  $.ajax({
    url: "https://mzwris.mizoram.gov.in/project-monitoring/php/upload.php",
    type: "POST",
    action: "wp_update",
    data: formData,
    enctype: "multipart/form-data",
    processData: false,
    contentType: false,
    processData: false,
    success: function (response) {
      if(response.status === "success"){
        var today = new Date().toISOString().split("T")[0];
        $('#workProgressForm')[0].reset();
        $("#wp_date").val(today);
        alert("Work progress updated successfully!");

      } else {
        alert("Error: " + response.message);
      }
    },
    error: function (xhr, status, error) {
      console.log("Hei hi a dik lo " + error);
    },
  });
}

function Progress_Graph(p_name) {
  $.getJSON('https://mzwris.mizoram.gov.in/project-monitoring/php/admin.php', { p_name: p_name }, function (data) {
    if(data.length===0){
      $("#aizawl_display").empty();
      $("#aizawl_display").html('<canvas id="aizawl_graph"></canvas>');
      alert('No Data Avalilable')
      console.log(data)
    }else{
      Aizawl_Display_Progress_Graph(data);
    }

  });
}

function Project_Items_Details(division) {
  $.getJSON(
    "https://mzwris.mizoram.gov.in/project-monitoring/php/pmksy.php",
    { action: "fetch_project_items_details", division: division },
    function (data) {
      var tableBody = $("#project_items_table");
      tableBody.empty(); // Clear existing data
      $.each(data, function (index, item) {
        var row =
          "<tr>" +
          "<td>" +
          item.p_name +
          "</td>" +
          "<td>" +
          item.item_name +
          "</td>" +
          "<td>" +
          item.qty +
          "</td>" +
          "<td>" +
          item.unit +
          "</td>" +
          "<td>" +
          item.works_category +
          "</td>" +
          "<td>" +
          item.amount +
          "</td>" +
          "</tr>";
        tableBody.append(row);
      });
    },
  );
}




export {
  PMKSYDetails,
  Fetch_Project_Details,
  Update_PMKSY_Details,
  Fetch_PMKSY_Details,
  Work_Progress_Details,
  Fetch_Project_Items,
  Fetch_Items_Cat_Amount,
  WP_Update,
  Project_Items_Details,
};
