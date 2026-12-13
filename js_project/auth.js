const emailInput = document.querySelector("#email");
const emailError = document.querySelector("#emailError");

emailInput.addEventListener("input", () => {

    if (emailInput.value === "") {
        emailError.textContent = "Email obligatoire";
    } else if(!emailInput.validity.valid) {
    emailError.textContent = "Format email invalide";
    }
    else {
        emailError.textContent = "";
    }
});
const passwordInput = document.querySelector("#password");
const passwordError = document.querySelector("#passwordError");

passwordInput.addEventListener("input", () => {

    if (passwordInput.value === "") {
        passwordError.textContent = "Mot de passe obligatoire";
    }
    else if (passwordInput.value.length < 6) {
        passwordError.textContent = "Mot de passe invalide";
    }
    else {
        passwordError.textContent = "";
    }

});