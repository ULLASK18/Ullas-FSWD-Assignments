document.getElementById('registration-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const messageBox = document.getElementById('message-box');
    
    let errors = [];

    // Validation Logic
    if (name.length < 3) {
        errors.push("Name must be at least 3 characters long.");
    }

    if (!validateEmail(email)) {
        errors.push("Please enter a valid email address.");
    }

    if (password.length < 6) {
        errors.push("Password must be at least 6 characters long.");
    }

    // Show Results
    messageBox.innerHTML = "";
    if (errors.length > 0) {
        messageBox.className = "message error";
        messageBox.innerHTML = errors.join("<br>");
    } else {
        messageBox.className = "message success";
        messageBox.innerHTML = "Success! Your account has been created.";
        this.reset(); // Clear the form
    }
});

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}
