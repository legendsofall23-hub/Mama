// OPEN INVITATION

const openButton = document.getElementById("openButton");
const backButton = document.getElementById("backButton");

const opening = document.getElementById("opening");
const invitationCard = document.getElementById("invitationCard");

openButton.addEventListener("click", () => {
  opening.style.display = "none";
  invitationCard.style.display = "block";
});

backButton.addEventListener("click", () => {
  invitationCard.style.display = "none";
  opening.style.display = "block";
});


// FLOATING MOONS AND SPARKLES

const particleLayer = document.getElementById("particle-layer");

const symbols = [
  "🌙",
  "🌛",
  "🌕",
  "✨",
  "✧",
  "✦",
  "⋆"
];

const particleCount = window.innerWidth < 600 ? 24 : 42;

for (let i = 0; i < particleCount; i++) {

  const particle = document.createElement("span");

  particle.className = "particle";

  // Random position across the screen
  particle.style.left =
    (2 + Math.random() * 96) + "%";

  particle.style.top =
    (2 + Math.random() * 96) + "%";

  // Different sizes
  particle.style.setProperty(
    "--size",
    (11 + Math.random() * 15) + "px"
  );

  // Smooth movement speed
  particle.style.setProperty(
    "--duration",
    (9 + Math.random() * 12) + "s"
  );

  // Different brightness
  particle.style.setProperty(
    "--opacity",
    (0.35 + Math.random() * 0.5).toFixed(2)
  );

  // Different movement directions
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

  // Random starting animation time
  particle.style.animationDelay =
    (-Math.random() * 12) + "s";

  particleLayer.appendChild(particle);
}
