function validateForm() {

    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var level = document.getElementById("level").value;

    if (!email.endsWith("@azhar.edu.eg")) {
        alert("Email must end with @azhar.edu.eg");
        return false;
    }

    if (password.length < 8) {
        alert("Password must be at least 8 characters");
        return false;
    }

    if (level === "") {
        alert("Please select your academic year");
        return false;
    }

     window.location.href = "students.html";
    return false;
}