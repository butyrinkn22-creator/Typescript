document.addEventListener("DOMContentLoaded", () => {
    enum BackgroundColor {
        White = "white",
        Blue = "blue",
        Green = "green"
    }

    const greetBtn = document.getElementById("greetBtn") as HTMLButtonElement;
    const colorSelect = document.getElementById("colorSelect") as HTMLSelectElement;
    const nameInput = document.getElementById("nameInput") as HTMLInputElement;
    const ageInput = document.getElementById("ageInput") as HTMLInputElement;
    const hobbyInput = document.getElementById("hobbyInput") as HTMLInputElement;
    const expInput = document.getElementById("expInput") as HTMLInputElement;
    const result = document.getElementById("result") as HTMLDivElement;

    greetBtn.addEventListener("click", () => {
        const color = colorSelect.value as BackgroundColor;
        document.body.style.backgroundColor = color;

        const name = nameInput.value.trim();
        const age = Number(ageInput.value.trim());
        const hobby = hobbyInput.value.trim();
        const experience = Number(expInput.value.trim());

    if (!name || !hobby || isNaN(age) || isNaN(experience)) {
        result.textContent = "Будь ласка, заповніть всі поля правильно!";
        return;
    }

    let hobbyMessage: string;
      if (experience > 5) {
          hobbyMessage = `Вау, ти справжній експерт у ${hobby}!`;
      } else if (experience >= 1) {
          hobbyMessage = `Чудово, ти вже маєш досвід у ${hobby}.`;
      } else {
          hobbyMessage = `Все попереду! Починати нове хобі — це цікаво.`;
      }

    result.textContent = `Привіт, ${name}! Тобі ${age} років. Твоє хобі — ${hobby}. ${hobbyMessage}`;
    });
});
