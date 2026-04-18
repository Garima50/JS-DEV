let form = document.querySelector("form");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let isvalid = true;

form.addEventListener("submit", function(dets) {
    dets.preventDefault();

    document.querySelector("#emailError").textContent = "";
    document.querySelector("#passwordError").textContent = "";

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    let emailans = emailRegex.test(email.value);
    let passans = passwordRegex.test(password.value);

    if(!emailans) {
        document.querySelector("#emailError").textContent = "Email format not correct!";
        document.querySelector("#emailError").style.color = "red";
        isvalid = false;
    } 
    if(!passans) {
        document.querySelector("#passwordError").textContent = "Password format not correct!";
        document.querySelector("#passwordError").style.color = "red";
        isvalid = false;
    } 
    if(isvalid) {
        document.querySelector("#final").textContent = "Validation is completed!";
        document.querySelector("#final").style.color = "green";
    }

})
