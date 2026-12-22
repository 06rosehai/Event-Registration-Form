// ======================================
// EVENTRA - FORM VALIDATION
// ======================================

const form = document.getElementById("registrationForm");

const successMessage = document.getElementById("successMessage");

const summary = document.getElementById("summary");


// INPUT ELEMENTS

const nameInput = document.getElementById("name");

const emailInput = document.getElementById("email");

const phoneInput = document.getElementById("phone");

const yearInput = document.getElementById("year");

const termsInput = document.getElementById("terms");


// REGEX PATTERNS

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const phonePattern = /^[0-9]{10}$/;


// ======================================
// CLEAR ERROR
// ======================================

function clearError(input, errorId) {

    document.getElementById(errorId).textContent = "";

    input.removeAttribute("aria-invalid");

}


// ======================================
// SHOW ERROR
// ======================================

function showError(input, errorId, message) {

    document.getElementById(errorId).textContent = message;

    if (input) {
        input.setAttribute("aria-invalid", "true");
    }

}


// ======================================
// VALIDATE NAME
// ======================================

function validateName() {

    if (nameInput.value.trim() === "") {

        showError(
            nameInput,
            "nameError",
            "Please enter your full name."
        );

        return false;

    }

    clearError(nameInput, "nameError");

    return true;

}


// ======================================
// VALIDATE EMAIL
// ======================================

function validateEmail() {

    const email = emailInput.value.trim();

    if (email === "") {

        showError(
            emailInput,
            "emailError",
            "Email address is required."
        );

        return false;

    }

    if (!emailPattern.test(email)) {

        showError(
            emailInput,
            "emailError",
            "Please enter a valid email address."
        );

        return false;

    }

    clearError(emailInput, "emailError");

    return true;

}


// ======================================
// VALIDATE PHONE
// ======================================

function validatePhone() {

    const phone = phoneInput.value.trim();

    if (phone === "") {

        showError(
            phoneInput,
            "phoneError",
            "Phone number is required."
        );

        return false;

    }

    if (!phonePattern.test(phone)) {

        showError(
            phoneInput,
            "phoneError",
            "Enter exactly 10 digits."
        );

        return false;

    }

    clearError(phoneInput, "phoneError");

    return true;

}


// ======================================
// VALIDATE YEAR
// ======================================

function validateYear() {

    if (yearInput.value === "") {

        showError(
            yearInput,
            "yearError",
            "Please select your year of study."
        );

        return false;

    }

    clearError(yearInput, "yearError");

    return true;

}


// ======================================
// VALIDATE WORKSHOP
// ======================================

function validateWorkshop() {

    const selected = document.querySelector(
        'input[name="workshop"]:checked'
    );

    if (!selected) {

        showError(
            null,
            "workshopError",
            "Please select a workshop."
        );

        return false;

    }

    document.getElementById("workshopError").textContent = "";

    return true;

}


// ======================================
// VALIDATE TERMS
// ======================================

function validateTerms() {

    if (!termsInput.checked) {

        showError(
            null,
            "termsError",
            "Please accept the Terms and Conditions."
        );

        return false;

    }

    document.getElementById("termsError").textContent = "";

    return true;

}


// ======================================
// REAL-TIME VALIDATION
// ======================================

nameInput.addEventListener("input", validateName);

emailInput.addEventListener("input", validateEmail);

phoneInput.addEventListener("input", function () {

    this.value = this.value.replace(/\D/g, "").slice(0, 10);

    validatePhone();

});

yearInput.addEventListener("change", validateYear);

document.querySelectorAll('input[name="workshop"]').forEach(radio => {

    radio.addEventListener("change", validateWorkshop);

});

termsInput.addEventListener("change", validateTerms);


// ======================================
// FORM SUBMISSION
// ======================================

form.addEventListener("submit", function (event) {

    event.preventDefault();

    // VALIDATE ALL FIELDS

    const results = [
        validateName(),
        validateEmail(),
        validatePhone(),
        validateYear(),
        validateWorkshop(),
        validateTerms()
    ];

    const isValid = results.every(result => result === true);


    if (!isValid) {

        const firstInvalid = form.querySelector('[aria-invalid="true"]');

        if (firstInvalid) {
            firstInvalid.focus();
        } else if (!validateWorkshop()) {
            document.querySelector('input[name="workshop"]').focus();
        } else {
            termsInput.focus();
        }

        return;

    }


    // GET USER INFORMATION

    const name = nameInput.value.trim();

    const email = emailInput.value.trim();

    const phone = phoneInput.value.trim();

    const year = yearInput.value;

    const workshop = document.querySelector(
        'input[name="workshop"]:checked'
    ).value;


    // CREATE SUMMARY SAFELY

    const details = [
        ["Full Name", name],
        ["Email Address", email],
        ["Phone Number", phone],
        ["Year of Study", year],
        ["Workshop", workshop]
    ];

    summary.replaceChildren();

    details.forEach(([label, value]) => {

        const paragraph = document.createElement("p");

        const strong = document.createElement("strong");

        strong.textContent = label + ": ";

        paragraph.append(
            strong,
            document.createTextNode(value)
        );

        summary.appendChild(paragraph);

    });


    // DISPLAY SUCCESS SCREEN

    form.hidden = true;

    successMessage.hidden = false;

    successMessage.setAttribute("tabindex", "-1");

    successMessage.focus();

});


// ======================================
// REGISTER AGAIN
// ======================================

document.getElementById("registerAgain").addEventListener("click", function () {

    form.reset();

    form.hidden = false;

    successMessage.hidden = true;

    summary.replaceChildren();

    nameInput.focus();

});