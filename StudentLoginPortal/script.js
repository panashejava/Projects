function login(){

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if(username === "" || password === ""){

        document.getElementById("message").innerHTML =
        "Please enter Student ID and Password.";

        document.getElementById("message").style.color = "red";

    }

    else if(username === "student123" && password === "admin123"){

        document.getElementById("message").innerHTML =
        "Login Successful!";

        document.getElementById("message").style.color = "green";

    }

    else{

        document.getElementById("message").innerHTML =
        "Invalid Student ID or Password.";

        document.getElementById("message").style.color = "red";

    }

}