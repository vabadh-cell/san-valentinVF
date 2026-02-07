document.addEventListener("DOMContentLoaded", () => {
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const card = document.querySelector(".card");

  // Cuando dice SÍ
  yesBtn.addEventListener("click", () => {
    card.innerHTML = `
      <h2>Let's Goooo 💖</h2>
      <img src="https://i.pinimg.com/originals/29/57/f7/2957f7c7d2ef62de281dac2765bb7acb.gif"
      class="cute-img">
      <p>
        Gracias por decir que sí, mi amor 🥹❤️<br><br>
        Estoy muy ansioso de que seas mi San Valentín.<br>
        Anhelo pasar un día hermoso contigo,<br>
        lleno de amor, sonrisas y recuerdos inolvidables.<br><br>
        Te amo profundamente y espero<br>
        tener muchos San Valentines más junto a ti 💕
      </p>
    `;
  });

  // El NO se escapa 😈
  noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;
  });
});