/* ==========================================================================
   1. LAB MODULE CONFIGURATION (31 COMPLETED FILES ACROSS 9 MODULES)
   Update any file path below if a specific file in Lab1Jeemy..Lab8Jeemy differs.
   ========================================================================== */
const LAB_MODULES = [
  {
    id: 1,
    code: "MOD // 01",
    title: "LAB 1",
    cover: "PngIndex/photo1.png",
    theme: "theme-cyan",
    xp: "+300 XP COMPLETED",
    files: [
      { name: "Exercise Wonderbuuk", path: "Lab1Jeemy/Html/Lab1WonderExer.html" },
      { name: "Exercise A", path: "Lab1Jeemy/Html/lab1_ExerA.html" },
      { name: "Exercise B", path: "Lab1Jeemy/Html/lab1_ExerB.html" }
    ]
  },
  {
    id: 2,
    code: "MOD // 02",
    title: "LAB 2",
    cover: "PngIndex/photo2.png",
    theme: "theme-magenta",
    xp: "+300 XP COMPLETED",
    files: [
      { name: "Exercise Wonderbuuk", path: "Lab2Jeemy/Lab2ExerWonder.html" },
      { name: "Exercise 2", path: "Lab2Jeemy/Lab2_Exer2.html" },
      { name: "Exercise A", path: "Lab2Jeemy/Lab2_ExerA.html" },
      { name: "Exercise B", path: "Lab2Jeemy/Lab2_ExerB.html" }
    ]
  },
  {
    id: 3,
    code: "MOD // 03",
    title: "LAB 3",
    cover: "PngIndex/photo3.png",
    theme: "theme-cyan",
    xp: "+300 XP COMPLETED",
    files: [
      { name: "Exercise Wonderbuuk", path: "Lab3Jeemy/Lab3ExerWonder.html" },
      { name: "Exercise A", path: "Lab3Jeemy/Lab3_ExerA.html" },
      { name: "Exercise B", path: "Lab3Jeemy/Lab3_ExerB.html" }
    ]
  },
  {
    id: 4,
    code: "MOD // 04",
    title: "LAB 4",
    cover: "PngIndex/photo4.png",
    theme: "theme-magenta",
    xp: "+300 XP COMPLETED",
    files: [
      { name: "Exercise Wonderbuuk", path: "Lab4Jeemy/Html/Lab4ExerWonder.html" },
      { name: "Exercise A", path: "Lab4Jeemy/Html/Lab4_ExerA.html" },
      { name: "Exercise B", path: "Lab4Jeemy/Html/Lab4_ExerB.html" }
    ]
  },
  {
    id: 5,
    code: "MOD // 05",
    title: "LAB 5",
    cover: "PngIndex/photo5.png",
    theme: "theme-cyan",
    xp: "+300 XP COMPLETED",
    files: [
      { name: "Exercise Wonderbuuk", path: "Lab5Jeemy/Html/Lab5ExerWonder.html" },
      { name: "Exercise A", path: "Lab5Jeemy/Html/Lab5_ExerA.html" },
      { name: "Exercise B", path: "Lab5Jeemy/Html/Lab5_ExerB.html" }
    ]
  },
  {
    id: 6,
    code: "MOD // 06",
    title: "LAB 6",
    cover: "PngIndex/photo6.png",
    theme: "theme-magenta",
    xp: "+300 XP COMPLETED",
    files: [
      { name: "Exercise Wonderbuuk", path: "Lab6Jeemy/Html/Lab6ExerWonder.html" },
      { name: "Exercise A", path: "Lab6Jeemy/Html/Lab6_ExerA.html" },
      { name: "Exercise B", path: "Lab6Jeemy/Html/Lab6_ExerB.html" }
    ]
  }
];

const CAPSTONE_MODULES = [
  {
    id: 7,
    code: "MOD // 07",
    title: "LAB 7",
    subtitle: "FINAL CAPSTONE",
    cover: "PngIndex/photo7.png",
    theme: "theme-cyan",
    files: [
      { name: "Exercise Wonderbuuk", path: "Lab7Jeemy/Html/Lab7ExerWonder.html" },
      { name: "Exercise A", path: "Lab7Jeemy/Html/Lab7_ExerA.html" },
      { name: "Exercise B", path: "Lab7Jeemy/Html/Lab7_ExerB.html" }
    ]
  },
  {
    id: 8,
    code: "MOD // 08",
    title: "LAB 8",
    subtitle: "LABORATORY MODULE 8",
    cover: "PngIndex/photo8.png",
    theme: "theme-magenta",
    files: [
      { name: "Exercise Wonderbuuk", path: "Lab8Jeemy/Html/Lab8ExerWonder.html" },
      { name: "Exercise A", path: "Lab8Jeemy/Html/Lab8_ExerA.html" },
      { name: "Exercise B", path: "Lab8Jeemy/Html/Lab8_ExerB.html" }
    ]
  },
  {
    id: 9,
    code: "GP // FINAL",
    title: "SOBERPORT",
    subtitle: "GROUP PROJECT • COASTAL CAFÉ WEB APP",
    cover: "PngIndex/Soberportlogo.png",
    isLogoOnly: true,
    theme: "theme-cyan",
    files: [
      { name: "Home (index.html)", path: "GP Project - SoberPort/index.html" },
      { name: "About Us (about.html)", path: "GP Project - SoberPort/about.html" },
      { name: "Our Menu (menu.html)", path: "GP Project - SoberPort/menu.html" },
      { name: "Our Story (story.html)", path: "GP Project - SoberPort/story.html" },
      { name: "Reviews (reviews.html)", path: "GP Project - SoberPort/reviews.html" },
      { name: "Contact Us (contact.html)", path: "GP Project - SoberPort/contact.html" }
    ]
  }
];

const STORAGE_KEY = "jeemy_csf3133_reviewed_files";
const TOTAL_FILES = 31;

/* ==========================================================================
   2. LECTURER INSPECTION TRACKER (LOCALSTORAGE)
   ========================================================================== */
function getReviewedSet() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

function saveReviewedSet(set) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
}

function updateReviewTelemetry() {
  const reviewed = getReviewedSet();
  const counterEl = document.getElementById("review-counter");
  if (counterEl) {
    counterEl.textContent = `REVIEWED: ${reviewed.size} / ${TOTAL_FILES}`;
  }

  document.querySelectorAll(".exercise-link").forEach((link) => {
    const path = link.dataset.path;
    const badge = link.querySelector(".ex-badge");
    if (reviewed.has(path)) {
      link.classList.add("is-reviewed");
      if (badge) badge.textContent = "REVIEWED ✓";
    } else {
      link.classList.remove("is-reviewed");
      if (badge) badge.textContent = "COMPLETED ✓";
    }
  });
}

/* ==========================================================================
   3. RENDER LAB CARDS & CAPSTONE BENTO MODULES
   ========================================================================== */
function renderArchive() {
  const grid = document.getElementById("labs-grid");
  const capstoneWrap = document.getElementById("capstone-container");

  grid.innerHTML = LAB_MODULES.map(
    (lab) => `
    <article class="lab-flip-slot ${lab.theme}" tabindex="0" aria-label="${lab.title} Module">
      <div class="lab-card-inner">
        <!-- Front Face -->
        <div class="card-face card-front">
          <img class="card-cover" src="${lab.cover}" alt="${lab.title} preview" />
          <div class="card-vignette"></div>
          <span class="mod-tag">${lab.code}</span>
          <div class="card-front-footer">
            <h2 class="lab-heading">${lab.title}</h2>
            <span class="status-completed">COMPLETED &#10003;</span>
          </div>
        </div>

        <!-- Back Face -->
        <div class="card-face card-back">
          <div class="back-header">
            <h3 class="back-title">${lab.title} // <span>${lab.files.length} FILES</span></h3>
            <span class="xp-pill">${lab.xp}</span>
          </div>
          <ul class="exercise-list">
            ${lab.files
              .map(
                (file) => `
              <li>
                <a class="exercise-link" href="${file.path}" data-path="${file.path}" target="_blank" rel="noopener">
                  <span class="ex-name"><span class="ex-bullet"></span>${file.name}</span>
                  <span class="ex-badge">COMPLETED &#10003;</span>
                </a>
              </li>`
              )
              .join("")}
          </ul>
        </div>
      </div>
    </article>`
  ).join("");

  capstoneWrap.innerHTML = CAPSTONE_MODULES.map(
    (mod) => `
    <article class="capstone-card glass-card ${mod.theme}">
      <div class="capstone-visual">
        ${
          mod.isLogoOnly
            ? `<img class="gp-logo-float" src="${mod.cover}" alt="${mod.title} logo" />`
            : `<img class="card-cover" src="${mod.cover}" alt="${mod.title} preview" />
               <div class="card-vignette"></div>`
        }
        <span class="mod-tag">${mod.code}</span>
        <div class="card-front-footer">
          <h2 class="lab-heading">${mod.title}</h2>
          <p class="capstone-subtitle">${mod.subtitle}</p>
          <span class="status-completed">COMPLETED &#10003;</span>
        </div>
      </div>

      <div class="capstone-files-pane">
        <div class="capstone-top-row">
          <span class="capstone-status">COMPLETED • ${mod.files.length}/${mod.files.length} FILES &#10003;</span>
          <div class="capstone-mini-bar" aria-hidden="true"></div>
        </div>
        <ul class="exercise-list">
          ${mod.files
            .map(
              (file) => `
            <li>
              <a class="exercise-link" href="${file.path}" data-path="${file.path}" target="_blank" rel="noopener">
                <span class="ex-name"><span class="ex-bullet"></span>${file.name}</span>
                <span class="ex-badge">&#10003;</span>
              </a>
            </li>`
            )
            .join("")}
        </ul>
      </div>
    </article>`
  ).join("");

  attachInteractions();
  updateReviewTelemetry();
}

/* ==========================================================================
   4. CARD FLIPS, 3D HERO TILT & CLICK TRACKING
   ========================================================================== */
function attachInteractions() {
  // Tap/keyboard toggle for touchscreens and accessibility
  document.querySelectorAll(".lab-flip-slot").forEach((slot) => {
    slot.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      slot.classList.toggle("is-flipped");
    });

    slot.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        if (e.target.closest("a")) return;
        e.preventDefault();
        slot.classList.toggle("is-flipped");
      }
    });
  });

  // Mark clicked files as reviewed
  document.querySelectorAll(".exercise-link").forEach((link) => {
    link.addEventListener("click", () => {
      const reviewed = getReviewedSet();
      reviewed.add(link.dataset.path);
      saveReviewedSet(reviewed);
      updateReviewTelemetry();
    });
  });

  // Reset inspection log button
  const resetBtn = document.getElementById("reset-log-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      updateReviewTelemetry();
    });
  }

  // Subtle 3D tilt & specular glare on hero card
  document.querySelectorAll(".tilt-surface").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 4;
      const rotateX = (0.5 - (y / rect.height)) * 4;

      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      card.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg)";
    });
  });
}

/* ==========================================================================
   5. MOVING 3D PERSPECTIVE GRID CANVAS WITH MOUSE PARALLAX
   ========================================================================== */
function initMovingGrid() {
  const canvas = document.getElementById("hud-grid");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let scrollOffset = 0;
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener("resize", resize);
  resize();

  window.addEventListener("mousemove", (e) => {
    targetX = (e.clientX / width - 0.5) * 2;
    targetY = (e.clientY / height - 0.5) * 2;
  });

  function renderFrame() {
    ctx.clearRect(0, 0, width, height);

    currentX += (targetX * 32 - currentX) * 0.06;
    currentY += (targetY * 20 - currentY) * 0.06;

    const cell = 64;
    scrollOffset = (scrollOffset + 0.45) % cell;

    const horizonY = height * 0.12 + currentY;
    const vanishX = width * 0.5 + currentX;

    // Perspective vertical rays
    for (let col = -14; col <= 14; col++) {
      const topX = vanishX + col * (cell * 0.48);
      const bottomX = vanishX + col * (cell * 1.9);

      const grad = ctx.createLinearGradient(topX, horizonY, bottomX, height);
      grad.addColorStop(0, "rgba(0, 245, 212, 0.03)");
      grad.addColorStop(0.5, "rgba(0, 245, 212, 0.13)");
      grad.addColorStop(1, "rgba(255, 0, 127, 0.16)");

      ctx.strokeStyle = grad;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(topX, horizonY);
      ctx.lineTo(bottomX, height);
      ctx.stroke();
    }

    // Moving horizontal depth lines & glowing intersection nodes
    for (let row = 0; row < 18; row++) {
      const progress = (row * cell + scrollOffset) / (height * 0.95);
      if (progress <= 0) continue;

      const y = horizonY + Math.pow(progress, 1.42) * (height * 0.92);
      if (y > height + 10) continue;

      const alpha = Math.min(progress * 0.32, 0.24);
      ctx.strokeStyle = `rgba(0, 245, 212, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();

      for (let col = -12; col <= 12; col++) {
        const spread = 0.48 + Math.pow(progress, 1.42) * 1.42;
        const x = vanishX + col * cell * spread;
        if (x < -10 || x > width + 10) continue;

        const isMagentaNode = (row + col) % 4 === 0;
        ctx.fillStyle = isMagentaNode
          ? `rgba(255, 0, 127, ${alpha * 2.4})`
          : `rgba(0, 245, 212, ${alpha * 2.4})`;

        ctx.beginPath();
        ctx.arc(x, y, 1.7, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    requestAnimationFrame(renderFrame);
  }

  renderFrame();
}

document.addEventListener("DOMContentLoaded", () => {
  renderArchive();
  initMovingGrid();
});
