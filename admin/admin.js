import { Progress_Graph, Items_Data } from "./admin_function.js";

$(window).on("load", function () {
  Progress_Graph('Lahmun Zau MIP, Phaizau');
  Items_Data(102)
  
});

$('#aizawl_project_name').on('change', function() {
  var selectedProject = $(this).val();
  if(selectedProject=='101'){
    Progress_Graph('Khawhnuai MIP, Sihphir')
    Items_Data(selectedProject)
  }else if(selectedProject=='102'){
    Progress_Graph('Lahmun Zau MIP, Phaizau')
    Items_Data(selectedProject)
  }else if(selectedProject=='103'){
    Progress_Graph('Tuivawl MIP, Sihfa')
    Items_Data(selectedProject)
  }else if(selectedProject=='104'){
    Progress_Graph('Rawkai Ph-II MIP, Tlungvel')
    Items_Data(selectedProject)
  }else{
    Progress_Graph('Tuikual MIP, Lungchhuan')
    Items_Data(selectedProject)
  }
});