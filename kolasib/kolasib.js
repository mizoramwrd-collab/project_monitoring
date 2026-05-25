import {
  Billing_Data,
  //addBillDetailsField,
  Todays_Date,
  Update_Insert
}  from "./kolasib_function.js";


$(window).on("load", function(){
  let uname = sessionStorage.getItem("uname");
  if (uname === null) {
    window.location.href = "../index.html";
  } else {
  var name='Kolasib'
  $.getJSON(
    "https://mzwris.mizoram.gov.in/mzwris/pmksy/pmksy.php?action=pmksy_exp&&name="+name,
    function (data) {
      $("#tbody").DataTable({
        data: data,
        destroy: true,
        searching: false,
        paging: true,
        info: false,
        lengthChange: false,
        pageLength: 10,
        columns: [
          { data: "scheme" },
          { data: "p_name" },
          { data: "LOC_Amt" },
          { data: "expenditure_incurred" },
        ],
      });

    }
  )
}
});

$("#todays_bill1").on("keyup",function(){
  const today_bill = $(this).val();
  const total_exp = $('#bill_amount').val();
  const total_amount = parseFloat(today_bill)+parseFloat(total_exp)
  $("#total_amount").val(total_amount)
})

$("#scheme").on("change", function () {
  var scheme = $(this).val();
  $(".section").addClass("d-none");
  if (scheme === "1") {
    $("#project-1").removeClass("d-none");
    $("#project-2").addClass("d-none");
    $("#project-3").addClass("d-none");
  } else if (scheme === "2") {
    $("#project-2").removeClass("d-none");
    $("#project-1").addClass("d-none");
    $("#project-3").addClass("d-none");
  } else if (scheme === "3") {
    $("#project-3").removeClass("d-none");
    $("#project-1").addClass("d-none");
    $("#project-2").addClass("d-none");
  }
});

$("#pmksy-1").on("change", function () {
  var project_name = $(this).val();
  if (project_name === "Sihlui") {
    var name = "Sihlui MI Project, Saiphai";
    $("#sms").val("1.47 lakh");
    $("#ca_amt").val("13.22 lakh");
    $.getJSON(
      "https://mzwris.mizoram.gov.in/mzwris/pmksy/pmksy.php?action=pmksy_one&&name=" +
        name,
      function (data) {
        Billing_Data(data);
      },
    );
  } else if (project_name === "Saikhuma") {
    var name = "Saikhuma Zau MI Project, Bukvannei";
    $("#sms").val("0.86 lakh");
    $("#ca_amt").val("7.73 lakh");
    $.getJSON(
      "https://mzwris.mizoram.gov.in/mzwris/pmksy/pmksy.php?action=pmksy_one&&name=" +
        name,
      function (data) {
        Billing_Data(data);
      },
    );
  }
});

$("#pmksy-2").on("change", function () {
  var project_name = $(this).val();
  if (project_name === "Dilzau") {
    var name = "Dilzau MI Project, Hortoki";
    $("#sms").val("2.09 lakh");
    $("#ca_amt").val("18.80 lakh");
    $.getJSON(
      "https://mzwris.mizoram.gov.in/mzwris/pmksy/pmksy.php?action=pmksy_one&&name=" +
        name,
      function (data) {
        Billing_Data(data);
      },
    );
  }
});

$("#pmksy-3").on("change", function () {
  var project_name = $(this).val();
  if (project_name === "Meidum") {
    var name = "Meidum MI Project, Bualpui";
    $.getJSON(
      "https://mzwris.mizoram.gov.in/mzwris/pmksy/pmksy.php?action=pmksy_one&&name=" +
        name,
      function (data) {
        Billing_Data(data);
      },
    );
  } else if (project_name === "Leiluk") {
    var name = "Leiluk MI Project, Bukpui";
    $.getJSON(
      "https://mzwris.mizoram.gov.in/mzwris/pmksy/pmksy.php?action=pmksy_one&&name=" +
        name,
      function (data) {
        Billing_Data(data);
      },
    );
  }else if (project_name === "Zukvar") {
    var name = "Zukvar Zau MI Project, Suarhliap";
    $.getJSON(
      "https://mzwris.mizoram.gov.in/mzwris/pmksy/pmksy.php?action=pmksy_one&&name=" +
        name,
      function (data) {
        Billing_Data(data);
      },
    );
  }else if (project_name === "Upper") {
    var name = "Upper Tuikhurlui MI Project, Chuhve";
    $.getJSON(
      "https://mzwris.mizoram.gov.in/mzwris/pmksy/pmksy.php?action=pmksy_one&&name=" +
        name,
      function (data) {
        Billing_Data(data);
      },
    );
  }
});

$("#data_submit").on("click", function (e) {
  e.preventDefault();

  //for retriving details
  // var total_amt = 0;
  // for (let i = 1; i < counter; i++) {
  //   var amt = $("#amount_" + i).val();
  //   total_amt += parseFloat(amt);
  // }

  var pid = $("#pid").val();
  var total_exp = $("#bill_amount").val();
  var loc_amt = $("#loc").val();
  var balance = parseFloat(loc_amt) - parseFloat(total_exp);
  var todays_bill1 = $("#todays_bill1").val();
  var todays_bill2 = $("#todays_bill2").val();
  const todays = Todays_Date();

  if (todays_bill1 === "" || todays_bill2 === "") {
    alert("Please enter today's bill amount.");
  } else if (todays_bill1 !== todays_bill2) {
    alert("Today's bill amount do not match.");
  } else if (parseFloat(todays_bill1) > parseFloat(balance)) {
    alert("Today's bill amount exceeds the available balance.");
  }else {
    var updated_bill = parseFloat(total_exp) + parseFloat(todays_bill1);
      //Bill_Details(pid, todays, counter);
    Update_Insert(todays, pid, todays_bill1, updated_bill);
  }
});


$("#logout").on("click", function(){
  window.location.href = "https://mzwris.mizoram.gov.in/mzwris/pmksy";
  sessionStorage.clear();
})