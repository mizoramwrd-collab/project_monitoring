export function Billing_Data(data) {
  var loc = [];
  var bill = [];
  var pid = [];
  data.forEach((element) => {
    loc.push(element.LOC_Amt);
    bill.push(element.bill_submitted);
    pid.push(element.p_id);
  });
  $("#pid").val(pid);
  if (loc[0] === null) {
    $("#loc").val("Nil");
  } else {
    $("#loc").val(loc + " lakhs");
  }

  if (bill[0] === null) {
    $("#bill_amount").val("Nil");
  } else {
    $("#bill_amount").val(bill + " lakhs");
  }
  $(".section").removeClass("d-none");
}

export function Todays_Date() {
  const currentDate = new Date();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth() + 1; // getMonth() returns 0-11
  const day = currentDate.getDate();
  const hours = currentDate.getHours();
  const minutes = currentDate.getMinutes();
  const formatTwoDigits = (num) => num.toString().padStart(2, "0");
  const formattedDate = `${year}-${formatTwoDigits(month)}-${formatTwoDigits(
    day,
  )} ${formatTwoDigits(hours)}:${formatTwoDigits(minutes)}`;
  return formattedDate;
}

// export function Bill_Details(pid,date,counter){

//   for(let i=1;i<counter;i++){

//   }
// }

export function Update_Insert(date, pid, todays_bill1,updated_bill) {
  $.post(
    "https://mzwris.mizoram.gov.in/mzwris/pmksy/pmksy.php",
    {
      pid: pid,
      todays_bill: todays_bill1,
      date: date,
      updated_bill:updated_bill
    },
    function (data) {
      if (data === "success") {
        alert("Bill amount of "+todays_bill1+" lakhs is submitted successfully.");
        location.reload();
      } else {
        alert("Error submitting bill amount. Please try again.");
      }
    },
  );
}

