$('#project_login').on('click', function(e) {
    e.preventDefault(); // Prevent the default form submission
    var username = $('#username').val();
    var password = $('#password').val();
    // var formData = $(this).serialize(); // Serialize the form data
    $.ajax({
        type: 'POST',
        url: 'https://mzwris.mizoram.gov.in/project-monitoring/php/login.php', // URL to the PHP file that will handle the request
        data:{
            usename : username,
            password:password
        },
        success: function(response) {
            // Handle the response from the server
            console.log(response); // For debugging purposes
            // You can add code here to update the UI based on the response
        },
        error: function(xhr, status, error) {
            // Handle any errors that occur during the request
            console.error(error); // For debugging purposes
            // You can add code here to display an error message to the user
        }
    });
});