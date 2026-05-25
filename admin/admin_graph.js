export default function Aizawl_Display_Progress_Graph(data) {
  var p_name = [];
  var item_name = [];
  var work_done = [];
  $("#aizawl_display").empty();
  $("#aizawl_display").html('<canvas id="aizawl_graph"></canvas>');
  var ctx = document.getElementById("aizawl_graph").getContext("2d");
  data.forEach((element) => {
    p_name.push(element.p_name);
    item_name.push(element.item_name);
    work_done.push(element["work_done_percent"]);
  });
  const aizawl_graph = new Chart(ctx, {
    type: "bar",
    data: {
      labels: item_name,
      datasets: [
        {
          label: "Work Done (%)",
          data: work_done,
          backgroundColor: [
        'rgba(255, 99, 132, 0.2)',
        'rgba(54, 162, 235, 0.2)',
        'rgba(255, 206, 86, 0.2)',
        'rgba(75, 192, 192, 0.2)',
        'rgba(153, 102, 255, 0.2)',
        'rgba(255, 159, 64, 0.2)'
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)',
        'rgba(255, 159, 64, 1)'
      ],
      borderWidth: 1
        },
      ],
    },
    options: {
      responsive: true,
      indexAxis: "y",
      scales: {
        x: {
          beginAtZero: true,
        }
      },
      plugins: {
        legend: {
          display: false,
        },
        title: {
          display: true,
          text: "Progress of Work Done (%)",
        },
        datalabels: {
          anchor: "center",
          align: "center",
          formatter: (value) => value + "%",
        }
      },


    },
  });
}
