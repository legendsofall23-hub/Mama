
document.addEventListener("DOMContentLoaded", function () {

  // OPENING AND INVITATION ELEMENTS
  const openButton = document.getElementById("openButton");
  const backButton = document.getElementById("backButton");

  const opening = document.getElementById("opening");
  const invitationCard = document.getElementById("invitationCard");

  // OPEN INVITATION
  if (openButton && opening && invitationCard) {
    openButton.addEventListener("click", function () {
      opening.style.display = "none";
      invitationCard.style.display = "block";
    });
  }

  // BACK TO COVER
  if (backButton && opening && invitationCard) {
    backButton.addEventListener("click", function () {
      invitationCard.style.display = "none";
      opening.style.display = "block";
    });
  }

  // FLOATING MOONS AND SPARKLES
  const particleLayer = document.getElementById("particle-layer");

  if (particleLayer) {

    const symbols = ["🌙", "🌛", "🌕", "✨", "✧", "✦", "⋆"];

    const particleCount = window.innerWidth < 600 ? 24 : 42;

    for (let i = 0; i < particleCount; i++) {

      const particle = document.createElement("span");

      particle.className = "particle";
      particle.textContent = symbols[i % symbols.length];

      particle.style.left = (2 + Math.random() * 96) + "%";
      particle.style.top = (2 + Math.random() * 96) + "%";

      particle.style.setProperty(
        "--size",
        (11 + Math.random() * 15) + "px"
      );

      particle.style.setProperty(
        "--duration",
        (9 + Math.random() * 12) + "s"
      );

      particle.style.setProperty(
        "--opacity",
        (0.35 + Math.random() * 0.5).toFixed(2)
      );

      particle.style.setProperty(
        "--x1",
        (-14 + Math.random() * 28) + "px"
      );

      particle.style.setProperty(
        "--y1",
        (-14 + Math.random() * 28) + "px"
      );

      particle.style.setProperty(
        "--x2",
        (-27 + Math.random() * 54) + "px"
      );

      particle.style.setProperty(
        "--y2",
        (-27 + Math.random() * 54) + "px"
      );

      particle.style.setProperty(
        "--x3",
        (-18 + Math.random() * 36) + "px"
      );

      particle.style.setProperty(
        "--y3",
        (-18 + Math.random() * 36) + "px"
      );

      particle.style.animationDelay =
        (-Math.random() * 12) + "s";

      particleLayer.appendChild(particle);
    }
  }

});
