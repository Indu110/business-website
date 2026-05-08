// DARK MODE
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}


// FORM VALIDATION
const form = document.getElementById("contactForm");

if (form) {

  form.addEventListener("submit", function(e) {

    e.preventDefault();

    let email = document.getElementById("email").value;

    let message = document.getElementById("message").value;


    if (!email.includes("@")) {

      document.getElementById("error").textContent =
        "Enter valid email";

      return;
    }


    if (message.length < 10) {

      document.getElementById("error").textContent =
        "Message too short";

      return;
    }

    document.getElementById("error").textContent =
      "Message Sent Successfully!";

  });

}