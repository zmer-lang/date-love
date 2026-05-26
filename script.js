const form = document.querySelector("#dateForm");
const resultCard = document.querySelector("#resultCard");
const resultTitle = document.querySelector("#resultTitle");
const resultText = document.querySelector("#resultText");
const noButton = document.querySelector("#noButton");
const prevButton = document.querySelector("#prevButton");
const nextButton = document.querySelector("#nextButton");
const submitButton = document.querySelector("#submitButton");
const steps = Array.from(document.querySelectorAll(".form-step"));
const progressDots = Array.from(document.querySelectorAll(".step-progress span"));

let currentStep = 0;

const formatDate = (value) => {
  if (!value) return "une date mystère";
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${value}T12:00:00`));
};

const updateStep = () => {
  steps.forEach((step, index) => {
    step.classList.toggle("is-active", index === currentStep);
  });

  progressDots.forEach((dot, index) => {
    dot.classList.toggle("is-active", index <= currentStep);
  });

  prevButton.classList.toggle("is-visible", currentStep > 0);
  nextButton.classList.toggle("is-hidden", currentStep === steps.length - 1);
  submitButton.classList.toggle("is-hidden", currentStep !== steps.length - 1);
  noButton.classList.toggle("is-hidden", currentStep !== steps.length - 1);
};

const getStepFields = () => {
  return Array.from(
    steps[currentStep].querySelectorAll("input, select, textarea")
  );
};

const canLeaveStep = () => {
  const fields = getStepFields();
  return fields.every((field) => field.reportValidity());
};

nextButton.addEventListener("click", () => {
  if (!canLeaveStep()) return;
  currentStep = Math.min(currentStep + 1, steps.length - 1);
  updateStep();
});

prevButton.addEventListener("click", () => {
  currentStep = Math.max(currentStep - 1, 0);
  updateStep();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const name = "Sérine";
  const date = formatDate(data.get("date"));
  const time = data.get("time") || "l'heure parfaite";
  const food = data.get("food");
  const vibe = data.get("vibe");
  const note = data.get("note");
  const reasons = data.getAll("reasons");

  resultTitle.textContent = `${name}, rendez-vous confirmé ? 💞`;
  resultText.textContent =
    `Programme idéal: ${date} à ${time}, avec ${food}, ambiance ${vibe}. ` +
    `Les raisons validées: ${reasons.join(", ")}. ` +
    (note ? `Et ton message: "${note}". ` : "") +
    "Joyeux anniversaire encore, ma belle. Maintenant il ne manque plus que ton vrai oui.";

  resultCard.classList.add("is-visible");
  resultCard.scrollIntoView({ behavior: "smooth", block: "center" });
});

noButton.addEventListener("mouseenter", () => {
  noButton.classList.toggle("no-dance");
  noButton.textContent = "Tu es sûre ? 😇";
});

noButton.addEventListener("click", () => {
  noButton.textContent = "Le oui est plus joli 💖";
});

updateStep();
