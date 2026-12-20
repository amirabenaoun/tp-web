const themeButton = document.getElementById("theme-toggle");
const backTopButton = document.getElementById("back-top");
const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("contact-feedback");

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeButton.textContent = document.body.classList.contains("dark") ? "Mode clair" : "Mode sombre";
});

window.addEventListener("scroll", () => {
  backTopButton.style.display = window.scrollY > 350 ? "block" : "none";
});

backTopButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.checkValidity()) {
    feedback.textContent = "Veuillez vérifier les champs du formulaire.";
    contactForm.reportValidity();
    return;
  }
  feedback.textContent = "Merci ! Le formulaire est valide (démo : aucun e-mail n’est envoyé).";
  contactForm.reset();
});
