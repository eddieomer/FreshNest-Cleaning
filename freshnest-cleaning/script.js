
const form = document.getElementById("quote-form");
const message = document.getElementById("form-message");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  message.textContent =
    "Thank you! Your demo quote was submitted successfully. No actual cleaning request was sent.";

  message.style.color = "#246b4c";

  form.reset();
});

form.addEventListener("input", function() {
  message.textContent = "";
});

