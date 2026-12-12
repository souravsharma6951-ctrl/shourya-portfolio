
import * as THREE from "three";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js";

// PLANET INFORMATION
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

// HTML ELEMENTS
const planetButtons = document.querySelectorAll(".planet-button");
const planetInfo = document.getElementById("planetInfo");
const startBtn = document.getElementById("startBtn");
const exploreBtn = document.getElementById("exploreBtn");
const explorer = document.getElementById("explorer");
const solarContainer = document.getElementById("solarSystem3D");

// UPDATE PLANET INFORMATION
function showPlanetInfo(name) {
  const planet = planetData[name];
  if (!planet) return;

  planetButtons.forEach(button => {
    button.classList.toggle("active", button.dataset.planet === name);
  });

  planetInfo.innerHTML = `
    <h3>${name}</h3>
    <p>${planet.description}</p>
    <br>
    <p><strong>Space fact:</strong> ${planet.fact}</p>
  `;
}

planetButtons.forEach(button => {
  button.addEventListener("click", () => {
    showPlanetInfo(button.dataset.planet);
  });
});

// SCROLL BUTTONS
function openExplorer() {
  explorer.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

startBtn?.addEventListener("click", openExplorer);
exploreBtn?.addEventListener("click", openExplorer);

// 3D SOLAR SYSTEM
if (solarContainer) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x03040d);

  const camera = new THREE.PerspectiveCamera(
    45,
    solarContainer.clientWidth / solarContainer.clientHeight,
    0.1,
    1000
  );

  camera.position.set(0, 17, 32);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(
    solarContainer.clientWidth,
    solarContainer.clientHeight
  );

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  solarContainer.appendChild(renderer.domElement);

  // CAMERA CONTROLS
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.minDistance = 9;
  controls.maxDistance = 65;
  controls.maxPolarAngle = Math.PI * 0.85;

  // LIGHTING
  scene.add(new THREE.AmbientLight(0xffffff, 0.65));

  const sunlight = new THREE.PointLight(0xffffff, 180, 120);
  sunlight.position.set(0, 0, 0);
  scene.add(sunlight);

  // PROCEDURAL PLANET TEXTURES
  function createPlanetTexture(baseColor, detailColor) {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 256;

    const ctx = canvas.getContext("2d");

    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, 512, 256);

    for (let i = 0; i < 100; i++) {
      ctx.fillStyle = detailColor;
      ctx.globalAlpha = Math.random() * 0.35;
      ctx.beginPath();

      const y = Math.random() * 256;
      const height = 2 + Math.random() * 15;

      ctx.ellipse(
        Math.random() * 512,
        y,
        20 + Math.random() * 100,
        height,
        0,
        0,
        Math.PI * 2
      );

      ctx.fill();
    }

    ctx.globalAlpha = 1;

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;

    return texture;
  }

  // SUN
  const sunGeometry = new THREE.SphereGeometry(2.2, 64, 64);

  const sunMaterial = new THREE.MeshBasicMaterial({
    color: 0xffb347
  });

  const sun = new THREE.Mesh(sunGeometry, sunMaterial);
  scene.add(sun);

  // SUN GLOW
  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = 128;
  glowCanvas.height = 128;

  const glowContext = glowCanvas.getContext("2d");
  const glowGradient = glowContext.createRadialGradient(
    64, 64, 5, 64, 64, 64
  );

  glowGradient.addColorStop(0, "rgba(255,180,60,0.8)");
  glowGradient.addColorStop(0.3, "rgba(255,120,20,0.3)");
  glowGradient.addColorStop(1, "rgba(255,80,0,0)");

  glowContext.fillStyle = glowGradient;
  glowContext.fillRect(0, 0, 128, 128);

  const glowTexture = new THREE.CanvasTexture(glowCanvas);

  const sunGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );

  sunGlow.scale.set(9, 9, 1);
  scene.add(sunGlow);

  // PLANET CONFIGURATION
  const planets = [
    { name: "Mercury", size: 0.35, distance: 3.7, speed: 0.9, color: "#999999", detail: "#555555" },
    { name: "Venus", size: 0.58, distance: 5.2, speed: 0.65, color: "#d9a66c", detail: "#8b5935" },
    { name: "Earth", size: 0.62, distance: 7, speed: 0.5, color: "#2868c7", detail: "#39a66c" },
    { name: "Mars", size: 0.47, distance: 8.8, speed: 0.4, color: "#c65b38", detail: "#74301f" },
    { name: "Jupiter", size: 1.25, distance: 12, speed: 0.25, color: "#d6a77d", detail: "#86543b" },
    { name: "Saturn", size: 1.05, distance: 15.5, speed: 0.19, color: "#d8c18c", detail: "#9b8050" },
    { name: "Uranus", size: 0.78, distance: 19, speed: 0.14, color: "#82d5dc", detail: "#3b929e" },
    { name: "Neptune", size: 0.76, distance: 22, speed: 0.11, color: "#3458ce", detail: "#172b82" }
  ];

  const planetMeshes = [];

  planets.forEach(data => {
    // ORBIT PATH
    const orbitGeometry = new THREE.BufferGeometry();
    const orbitPoints = [];

    for (let i = 0; i <= 160; i++) {
      const angle = (i / 160) * Math.PI * 2;

      orbitPoints.push(
        new THREE.Vector3(
          Math.cos(angle) * data.distance,
          0,
          Math.sin(angle) * data.distance
        )
      );
    }

    orbitGeometry.setFromPoints(orbitPoints);

    const orbitLine = new THREE.Line(
      orbitGeometry,
      new THREE.LineBasicMaterial({
        color: 0x53618f,
        transparent: true,
        opacity: 0.32
      })
    );

    scene.add(orbitLine);

    // ORBIT PIVOT
    const pivot = new THREE.Group();
    scene.add(pivot);

    // PLANET SURFACE
    const geometry = new THREE.SphereGeometry(data.size, 48, 48);

    const texture = createPlanetTexture(data.color, data.detail);

    const material = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.9,
      metalness: 0
    });

    const planet = new THREE.Mesh(geometry, material);

    planet.position.x = data.distance;
    planet.userData.planetName = data.name;

    pivot.add(planet);
    planetMeshes.push(planet);

    // SATURN'S RINGS
    if (data.name === "Saturn") {
      const ringGeometry = new THREE.RingGeometry(
        data.size * 1.35,
        data.size * 2.2,
        96
      );

      const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0xc9b58c,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8
      });

      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.x = -Math.PI / 2.4;
      planet.add(ring);
    }

    // URANUS RING
    if (data.name === "Uranus") {
      const ringGeometry = new THREE.RingGeometry(
        data.size * 1.35,
        data.size * 1.7,
        64
      );

      const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0x80cbd1,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.4
      });

      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.x = -Math.PI / 2.1;
      planet.add(ring);
    }

    planet.userData.pivot = pivot;
    planet.userData.speed = data.speed;
  });

  // STAR FIELD
  const starPositions = [];

  for (let i = 0; i < 1800; i++) {
    starPositions.push(
      (Math.random() - 0.5) * 180,
      (Math.random() - 0.5) * 100,
      (Math.random() - 0.5) * 180
    );
  }

  const starGeometry = new THREE.BufferGeometry();

  starGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(starPositions, 3)
  );

  const starMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.13,
    transparent: true,
    opacity: 0.85
  });

  const stars = new THREE.Points(starGeometry, starMaterial);
  scene.add(stars);

  // CLICK ON 3D PLANETS
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  renderer.domElement.addEventListener("click", event => {
    const rect = renderer.domElement.getBoundingClientRect();

    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    const hits = raycaster.intersectObjects(planetMeshes);

    if (hits.length > 0) {
      showPlanetInfo(hits[0].object.userData.planetName);
    }
  });

  // RESPONSIVE CANVAS
  function resizeScene() {
    const width = solarContainer.clientWidth;
    const height = solarContainer.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
  }

  window.addEventListener("resize", resizeScene);

  // ANIMATION
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const delta = clock.getDelta();

    sun.rotation.y += delta * 0.15;
    stars.rotation.y += delta * 0.002;

    planets.forEach((data, index) => {
      const planet = planetMeshes[index];

      planet.userData.pivot.rotation.y += delta * data.speed * 0.18;
      planet.rotation.y += delta * 0.5;
    });

    controls.update();
    renderer.render(scene, camera);
  }

  animate();
}

/* =================================
   FULL-SCREEN CINEMATIC SOLAR SYSTEM
================================= */

.topbar {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 20;
  background: linear-gradient(
    180deg,
    rgba(3, 4, 15, 0.85),
    transparent
  );
  border-bottom: none;
}

.hero {
  position: relative;
  width: 100%;
  height: 100vh;
  min-height: 650px;
  display: flex;
  align-items: center;
  padding: 110px 7% 50px;
  overflow: hidden;
}

.hero::before {
  z-index: 1;
  pointer-events: none;
  width: 60%;
  height: 100%;
  left: 0;
  top: 0;
  background: linear-gradient(
    90deg,
    rgba(3, 4, 15, 0.95),
    rgba(3, 4, 15, 0.55),
    transparent
  );
  filter: none;
  opacity: 1;
}

.hero-content {
  z-index: 3;
  width: 48%;
  max-width: 600px;
  pointer-events: none;
}

.hero-content button {
  pointer-events: auto;
}

.space-scene {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  overflow: hidden;
}

#solarSystem3D {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  min-height: 100%;
}

#solarSystem3D canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.explorer {
  position: relative;
  z-index: 2;
}

@media (max-width: 750px) {
  .hero {
    min-height: 750px;
    height: 100vh;
    padding: 120px 6% 40px;
    align-items: flex-start;
  }

  .hero-content {
    width: 100%;
    text-align: center;
    margin: 0 auto;
  }

  .hero-description {
    margin-left: auto;
    margin-right: auto;
  }

  .space-scene {
    opacity: 0.85;
  }

  .hero::before {
    width: 100%;
    background: linear-gradient(
      180deg,
      rgba(3, 4, 15, 0.8),
      rgba(3, 4, 15, 0.25),
      rgba(3, 4, 15, 0.7)
    );
  }
}
