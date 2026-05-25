import Aizawl_Display_Progress_Graph from './admin_graph.js';

function Progress_Graph(p_name) {
  $.getJSON('https://mzwris.mizoram.gov.in/project-monitoring/php/admin.php', { p_name: p_name }, function (data) {
    if(data.length===0){
      $("#aizawl_display").empty();
      $("#aizawl_display").html('<canvas id="aizawl_graph"></canvas>');
      alert('No Data Avalilable')
      
    }else{
      Aizawl_Display_Progress_Graph(data);
    }

  });
}


function Items_Data(pid){
  $.getJSON('https://mzwris.mizoram.gov.in/project-monitoring/php/admin.php',{pid : pid}, function(data){
    var tableBody = $("#item_table");
      tableBody.empty(); // Clear existing data
      $.each(data, function (index, item) {
        var row =
          "<tr>" +
          "<td>" +
          item.item_name +
          "</td>" +
          "<td>" +
          item.amount +
          "</td>" +
          "</tr>";
        tableBody.append(row);
      });

  })
}





export { Progress_Graph, Items_Data };