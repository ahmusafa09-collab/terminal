const inputPassword = document.getElementById("input-pw")
const buttonTogle = document.getElementById("btnShow")
const imageEyes = document.getElementById("img-show-pw")
const btnSubmit = document.getElementById("btn-submit")


buttonTogle.addEventListener("click", () => {
    alert()
        if (inputPassword.type === "password") {
            inputPassword.type = "text"
            imageEyes.setAttribute("src", "/image/hide-eyes.png")
        } else {
            inputPassword.type = "password"
            imageEyes.setAttribute("src", "/image/show-icon.png")
        }
    })

btnSubmit.addEventListener("click", () => {
const inputValuePassword = document.getElementById("input-pw").value;

    alert(`password yang anda masukan : ${inputValuePassword}`)
})