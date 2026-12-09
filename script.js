const feedbackForm = document.getElementById("feedbackForm");
const formMessage = document.getElementById("formMessage");

feedbackForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();

  if (!name) {
    formMessage.textContent = "Атыңды енгізуіңді сұраймыз.";
    return;
  }

  formMessage.textContent = `Рақмет, ${name}! Пікірің қабылданды.`;
  feedbackForm.reset();
});
