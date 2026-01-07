import { loadRoutine } from "./routine.js";

export async function showData() {
    const data = await loadRoutine();
    if (!data) return;

    const hour = new Date().getHours();
    const isNight = hour >= 15;

    const routineType = isNight ? "night" : "morning";
    const steps = data[routineType];

    const routineSection = document.querySelector(".routine");
    routineSection.innerHTML = "";

    steps.forEach((step, index) => {
        routineSection.innerHTML += `
      <article class="step">
        <div class="step-number">${index + 1}</div>
        <h2>${step.split("(")[0]}</h2>
        <p>${step}</p>
      </article>
    `;
    });

    document.querySelector("footer p").textContent =
        isNight ? "Nighttime routine" : "Morning routine";
}
