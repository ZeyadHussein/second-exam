const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const phoneInput = document.getElementById("phoneInput");
const ageInput = document.getElementById("ageInput");
const passInput = document.getElementById("passInput");
const repassInput = document.getElementById("repassInput");
const submitBtn = document.getElementById("submitBtn");

// Regex 
let nameRegex = /^[A-Za-z ]{3,}$/;
let emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
let phoneRegex = /^01[0-9]{9}$/; 
let ageRegex = /^([1-9][0-9]?|100)$/;
let passRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

document.querySelectorAll(".form-control").forEach((input) => {
  input.addEventListener("input", validateForm);
});

function validateForm() {
  validateField(nameInput, nameRegex, "nameAlert");
  validateField(emailInput, emailRegex, "emailAlert");
  validateField(phoneInput, phoneRegex, "phoneAlert");
  validateField(ageInput, ageRegex, "ageAlert");
  validateField(passInput, passRegex, "passAlert");

  validateRepassword();

  if (
    nameRegex.test(nameInput.value) &&
    emailRegex.test(emailInput.value) &&
    phoneRegex.test(phoneInput.value) &&
    ageRegex.test(ageInput.value) &&
    passRegex.test(passInput.value) &&
    repassInput.value === passInput.value
  ) {
    submitBtn.removeAttribute("disabled");
  } else {
    submitBtn.setAttribute("disabled", true);
  }
}

function validateField(input, regex, alertId) {
  const alert = document.getElementById(alertId);

  if (regex.test(input.value)) {
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    alert.classList.add("d-none");
  } else {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    alert.classList.remove("d-none");
  }
}

// repassword valid
function validateRepassword() {
  const alert = document.getElementById("repassAlert");

  if (repassInput.value !== "" && repassInput.value === passInput.value) {
    repassInput.classList.add("is-valid");
    repassInput.classList.remove("is-invalid");
    alert.classList.add("d-none");
  } else {
    repassInput.classList.add("is-invalid");
    repassInput.classList.remove("is-valid");
    alert.classList.remove("d-none");
  }
}
