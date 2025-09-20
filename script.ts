document.addEventListener("DOMContentLoaded", () => {
  const greetBtn = document.getElementById('greetBtn') as HTMLButtonElement;
  const colorSelect = document.getElementById('colorSelect') as HTMLSelectElement;
  const nameInput = document.getElementById('nameInput') as HTMLInputElement;
  const ageInput = document.getElementById('ageInput') as HTMLInputElement;
  const hobbyInput = document.getElementById('hobbyInput') as HTMLInputElement;
  const expInput = document.getElementById('expInput') as HTMLInputElement;
  const result = document.getElementById('result') as HTMLDivElement;

  greetBtn.addEventListener('click', () => {
    const color = colorSelect.value;
    document.body.style.backgroundColor = color;

    const name = nameInput.value.trim();
    const age = Number(ageInput.value.trim());
    const hobby = hobbyInput.value.trim();
    const experience = Number(expInput.value.trim());

    if (!name || !hobby || isNaN(age) || isNaN(experience)) {
      result.textContent = "Будь ласка, заповніть всі поля правильно!";
      return;
    }

    let hobbyMessage =
      experience > 5 ? `Вау, ти справжній експерт у ${hobby}!` :
      experience >= 1 ? `Чудово, ти вже маєш досвід у ${hobby}.` :
      `Все попереду! Починати нове хобі — це цікаво.`;

    result.textContent = `Привіт, ${name}! Тобі ${age} років. Твоє хобі — ${hobby}. ${hobbyMessage}`;
  });
});
