function validateForm() { //validate entire form before submissiomn

    // Clear all previous error messages
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("birthError").innerHTML = "";
    document.getElementById("sexError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("contactError").innerHTML = "";
    document.getElementById("usernameError").innerHTML = "";
    document.getElementById("passwordError").innerHTML = "";
    document.getElementById("confirmError").innerHTML = "";
    document.getElementById("outreachError").innerHTML = "";
    document.getElementById("causesError").innerHTML = "";
    document.getElementById("availabilityError").innerHTML = "";
    document.getElementById("successMessage").innerHTML = "";

    let isValid = true; //checks if form is valid, if not it will prevent submission and show error messages

    // full name must not be empty or less than 2 characters
    let fullName = document.getElementById("fullName").value.trim();
    if (fullName.length < 2) {
        document.getElementById("nameError").innerHTML = "Full name must be at least 2 characters.";
        isValid = false;
    }

    //must be at least 13 years old to sign up
    let birthdate = document.getElementById("birthdate").value;
    if (birthdate === "") {
        document.getElementById("birthError").innerHTML = "Please enter your birthdate.";
        isValid = false;
    } else {
        let today = new Date();
        let birth = new Date(birthdate);
        let age = today.getFullYear() - birth.getFullYear();

        if (age < 13) {
            document.getElementById("birthError").innerHTML = "You must be at least 13 years old.";
            isValid = false;
        }
    }

    //check if gender is selected
    let gender = document.getElementsByName("gender");
    let genderSelected = false;

    for (let i = 0; i < gender.length; i++) {
        if (gender[i].checked) {
            genderSelected = true;
        }
    }

    if (!genderSelected) {
        document.getElementById("sexError").innerHTML = "Please select your gender.";
        isValid = false;
    }

    // check email format must include @ and . 
    let email = document.getElementById("email").value;
    if (email.trim() === "" || email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        document.getElementById("emailError").innerHTML = "Enter a valid email address.";
        isValid = false;
    }

    // must not be empty
    let contact = document.getElementById("contact").value.trim();
    if (contact === "") {
        document.getElementById("contactError").innerHTML = "Contact number is required.";
        isValid = false;
    }

    // username must be 8-20 characters and only contain letters and numbers
    let username = document.getElementById("username").value;
    let lettersAndNumbers = /^[a-zA-Z0-9]+$/;

    if (username.length < 8 || username.length > 20) {
        document.getElementById("usernameError").innerHTML = "Username must be 8–20 characters.";
        isValid = false;
    }

    if (!lettersAndNumbers.test(username)) {
        document.getElementById("usernameError").innerHTML = "Username must only contain letters and numbers.";
        isValid = false;
    }

    // password must have at least 10 characters, 1 uppercase letter, 1 lowercase letter, and 1 number
    let password = document.getElementById("password").value;

    if (password.length < 10) {
        document.getElementById("passwordError").innerHTML = "Password must be at least 10 characters.";
        isValid = false;
    }

    if (!/[A-Z]/.test(password)) {
        document.getElementById("passwordError").innerHTML = "Password must have at least 1 uppercase letter.";
        isValid = false;
    }

    if (!/[a-z]/.test(password)) {
        document.getElementById("passwordError").innerHTML = "Password must have at least 1 lowercase letter.";
        isValid = false;
    }

    if (!/[0-9]/.test(password)) {
        document.getElementById("passwordError").innerHTML = "Password must have at least 1 number.";
        isValid = false;
    }

    // Check if passwords match
    let confirmPassword = document.getElementById("confirmPassword").value;
    if (confirmPassword !== password) {
        document.getElementById("confirmError").innerHTML = "Passwords do not match.";
        isValid = false;
    }

    // check if dropdown for advocacy area is selected
    let outreach = document.getElementById("outreachType").value;
    if (outreach === "") {
        document.getElementById("outreachError").innerHTML = "Please choose an advocacy area.";
        isValid = false;
    }

    // checks if at least one checkbox for causes is selected
    let causes = document.getElementsByName("causes");
    let causeSelected = false;

    for (let i = 0; i < causes.length; i++) {
        if (causes[i].checked) {
            causeSelected = true;
        }
    }

    if (!causeSelected) {
        document.getElementById("causesError").innerHTML = "Select at least one cause.";
        isValid = false;
    }

    // Check button selection for availability
    let availability = document.getElementsByName("availability");
    let availSelected = false;

    for (let i = 0; i < availability.length; i++) {
        if (availability[i].checked) {
            availSelected = true;
        }
    }

    if (!availSelected) {
        document.getElementById("availabilityError").innerHTML = "Please select your availability.";
        isValid = false;
    }

    // if all inputs are valuid 
    if (isValid) {
        document.getElementById("successMessage").innerHTML = "Signup successful! Welcome to the movement!";
    }

    // return final validation submission status
    return isValid;
}