
const planetData = {
  Mercury: {
    description: "Mercury is the smallest planet in our solar system and the closest planet to the Sun. A year on Mercury lasts just 88 Earth days.",
    fact: "Mercury has extreme temperature differences between day and night."
  },
  Venus: {
    description: "Venus is the hottest planet in our solar system. Its thick atmosphere traps heat and creates an intense greenhouse effect.",
    fact: "Venus rotates in the opposite direction to most planets."
  },
  Earth: {
    description: "Earth is our home planet and the only known world with life. Its liquid water and protective atmosphere make it special.",
    fact: "About 71% of Earth's surface is covered by water."
  },
  Mars: {
    description: "Mars is known as the Red Planet because of iron-rich dust on its surface. Scientists are studying it for clues about ancient life.",
    fact: "Mars has the largest volcano known in the solar system."
  },
  Jupiter: {
    description: "Jupiter is the largest planet in our solar system. It is a gas giant with powerful storms and many moons.",
    fact: "Jupiter's Great Red Spot is a gigantic storm."
  },
  Saturn: {
    description: "Saturn is famous for its spectacular ring system. It is a gas giant made mostly of hydrogen and helium.",
    fact: "Saturn's average density is lower than that of water."
  },
  Uranus: {
    description: "Uranus is an ice giant with a blue-green appearance caused by methane in its atmosphere.",
    fact: "Uranus rotates on its side compared with most planets."
  },
  Neptune: {
    description: "Neptune is the most distant planet from the Sun. It is a cold, dark world with incredibly powerful winds.",
    fact: "Neptune takes about 165 Earth years to orbit the Sun."
  }
};

// Select HTML elements
const planetButtons = document.querySelectorAll(".planet-button");
const planetInfo = document.getElementById("planetInfo");
const startBtn = document.getElementById("startBtn");
const exploreBtn = document.getElementById("exploreBtn");
const explorer = document.getElementById("explorer");

// Display information when a planet is clicked
planetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedPlanet = button.dataset.planet;
    const planet = planetData[selectedPlanet];

    if (!planet) return;

    planetButtons.forEach((item) => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    planetInfo.innerHTML = `
      <h3>${selectedPlanet}</h3>
      <p>${planet.description}</p>
      <br>
      <p><strong>Space fact:</strong> ${planet.fact}</p>
    `;
  });
});

// Scroll to the planet explorer
function openExplorer() {
  explorer.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

if (startBtn) {
  startBtn.addEventListener("click", openExplorer);
}

if (exploreBtn) {
  exploreBtn.addEventListener("click", openExplorer);
}
