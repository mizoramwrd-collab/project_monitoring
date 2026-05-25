function Sasci_Project_Names(divisionId) {
  $.getJSON(
    "https://mzwris.mizoram.gov.in/project-monitoring/php/sasci_get.php",
    { action: "sasci_projects_names", division_id: divisionId },
    function (data) {
      var wp_select = $("#project_name_options");
      wp_select.empty(); // Clear existing data
      var defaultOption =
        "<option selected disabled value=''>Select Project</option>";
      wp_select.append(defaultOption);
      $.each(data, function (index, item) {
        var option =
          "<option value='" + item.p_id + "'>" + item.p_name + "</option>";
        wp_select.append(option);
      });
    },
  );
}

function Sasci_Project_Details(formData) {
  // for(let [key,value] of formData.entries()){
  //   console.log(`${key} : ${value}`);
  // }
  $.ajax({
    url: "https://mzwris.mizoram.gov.in/project-monitoring/php/sasci_post.php",
    type: "POST",
    data: formData,
    enctype: "multipart/form-data",
    processData: false,
    contentType: false,
    success: function (response) {
      alert(response.message);
      window.location.reload();
    },
    error: function (xhr, status, error) {
      console.error("Error occurred while fetching SASCi project details.");
    },
  });
}

function Project_Details_Table() {
  $.getJSON(
    "https://mzwris.mizoram.gov.in/project-monitoring/php/sasci_get.php",
    { action: "fetch_project__details" },
    function (data) {
      var tableBody = $("#sasci_details_table");
      tableBody.empty(); // Clear existing data
      $.each(data, function (index, item) {
        var row =
          "<tr>" +
          "<td>" +
          item.div_name +
          "</td>" +
          "<td>" +
          item.subdiv_name +
          "</td>" +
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
          item.no_beneficiaries +
          "</td>" +
          "<td>" +
          item.benef_represent +
          "</td>" +
          "<td>" +
          item.benef_represent_phone +
          "</td>" +
          "<td>" +
          item.types_crops +
          "</td>" +
          "</tr>";
        tableBody.append(row);
      });
    },
  );
}

function Fetch_Project_Name(tabs) {
  console.log(tabs);
  if (tabs === "for_second") {
    $.getJSON(
      "https://mzwris.mizoram.gov.in/project-monitoring/php/sasci_get.php",
      { action: "fetch_p_name" },
      function (data) {
        var p_name = $("#sasci_wp_project_name");
        p_name.empty(); // Clear existing data
        var defaultOption =
          "<option selected disabled value=''>Select Project to Update</option>";
        p_name.append(defaultOption);
        $.each(data, function (index, item) {
          var option =
            "<option value='" + item.p_id + "'>" + item.p_name + "</option>";
          p_name.append(option);
        });
      },
    );
  } else {
    $.getJSON(
      "https://mzwris.mizoram.gov.in/project-monitoring/php/sasci_get.php",
      { action: "fetch_p_name" },
      function (data) {
        var p_name = $("#fetch_p_name");
        p_name.empty(); // Clear existing data
        var defaultOption =
          "<option selected disabled value=''>Select Project to Update</option>";
        p_name.append(defaultOption);
        $.each(data, function (index, item) {
          var option =
            "<option value='" + item.p_name + "'>" + item.p_name + "</option>";
          p_name.append(option);
        });
      },
    );
  }
}

function Fetch_PD4Update(p_name) {
  $.getJSON(
    "https://mzwris.mizoram.gov.in/project-monitoring/php/sasci_get.php",
    { action: "fetch_pd4update", p_name: p_name },
    function (data) {
      if (data.length > 0) {
        $("#division").val(data[0].div_name);
        $("#sub_division").val(data[0].subdiv_name);
        $("#start_date").val(data[0].start_date);
        $("#end_date").val(data[0].end_date);
        $("#site_engineer").val(data[0].site_engineer);
        $("#irrigation_area").val(data[0].irri_potential_area);
        $("#crops_grown").val(data[0].types_crops);
        $("#beneficiaries_zat").val(data[0].no_beneficiaries);
        $("#beneficiaries_representative").val(data[0].benef_represent);
        $("#beneficiaries_phone").val(data[0].benef_represent_phone);
        $("#p_name").val(data[0].p_name);
        $("#p_id").val(data[0].p_id);
      }
    },
  );
}

function Update_Project_Details(UpdateFormData) {
  for (let [key, value] of UpdateFormData.entries()) {
    console.log(`${key} : ${value}`);
  }
  $.ajax({
    url: "https://mzwris.mizoram.gov.in/project-monitoring/php/sasci_post.php",
    type: "POST",
    data: UpdateFormData,
    enctype: "multipart/form-data",
    processData: false,
    contentType: false,
    success: function (response) {
      alert(response.message);
      window.location.reload();
    },
    error: function (xhr, status, error) {
      console.error("Error occurred while fetching SASCi project details.");
    },
  });
}

function Fetch_Project_Items(pid){
  $.getJSON(
      "https://mzwris.mizoram.gov.in/project-monitoring/php/sasci_get.php",
      { action: "fetch_p_items",p_id:pid },
      function (data) {
        var p_name = $("#sasci_wp_project_item");
        p_name.empty(); // Clear existing data
        var defaultOption =
          "<option selected disabled value=''>Select Projects Items</option>";
        p_name.append(defaultOption);
        $.each(data, function (index, item) {
          var option =
            "<option value='" + item.item_name + "'>" + item.item_name + "</option>";
          p_name.append(option);
        });
      },
    );

}

function Fetch_Amt_WorkCategory(item_name){
  $.getJSON(
      "https://mzwris.mizoram.gov.in/project-monitoring/php/sasci_get.php",
      { action: "fetch_item_amt_cat",item_name:item_name },
      function (data) {
        if(data.length>0){
          $("#sasci_wp_work_category").val(data[0].work_category);
          $("#sasci_wp_work_amount").val(data[0].amt);

        }
        
      },
    );

}

export {
  Sasci_Project_Names,
  Sasci_Project_Details,
  Project_Details_Table,
  Fetch_Project_Name,
  Fetch_PD4Update,
  Update_Project_Details,
  Fetch_Project_Items,
  Fetch_Amt_WorkCategory
};
