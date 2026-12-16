document.addEventListener("DOMContentLoaded", () => {
  initNavbarScroll();
  initAccentSwitcher();
  initAnimatedCounters();
  initServiceFilter();
  initServiceModal();
  initCostEstimator();
  initContactForm();
});

// 1. Sticky Navbar Elevation on Scroll
function initNavbarScroll() {
  const navbar = document.querySelector(".ft-navbar");
  if (!navbar) return;
  const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

// 2. Live Neon Accent Mode Switcher (Cyan / Acid Lime / Neon Magenta)
function initAccentSwitcher() {
  const saved = localStorage.getItem("ft_neon_accent") || "cyan";
  applyAccent(saved);

  document.querySelectorAll("[data-accent-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-accent-mode");
      applyAccent(mode);
      localStorage.setItem("ft_neon_accent", mode);
    });
  });
}

function applyAccent(mode) {
  document.body.classList.remove("accent-magenta", "accent-lime");
  if (mode === "magenta") document.body.classList.add("accent-magenta");
  if (mode === "lime") document.body.classList.add("accent-lime");

  document.querySelectorAll("[data-accent-mode]").forEach((btn) => {
    const active = btn.getAttribute("data-accent-mode") === mode;
    btn.style.outline = active ? "2px solid #FFFFFF" : "none";
    btn.style.transform = active ? "scale(1.18)" : "scale(1)";
  });
}

// 3. Animated KPI Counters
function initAnimatedCounters() {
  const counters = document.querySelectorAll("[data-count-target]");
  if (!counters.length) return;

  const animate = (el) => {
    const target = parseFloat(el.getAttribute("data-count-target"));
    const suffix = el.getAttribute("data-count-suffix") || "";
    const decimals = (target.toString().split(".")[1] || "").length;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / 1100, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animate(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  counters.forEach((c) => observer.observe(c));
}

// 4. Dynamic Service Category Filtering (Lab8_ExerWonderservices.html)
function initServiceFilter() {
  const buttons = document.querySelectorAll(".ft-filter-btn");
  const cards = document.querySelectorAll(".service-item");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      cards.forEach((card) => {
        const match = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.toggle("d-none", !match);
      });
    });
  });
}

// 5. Dynamic Service Scope Modal (Lab8_ExerWonderservices.html)
function initServiceModal() {
  const modalEl = document.getElementById("serviceDetailModal");
  if (!modalEl) return;

  document.querySelectorAll("[data-service-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const title = btn.getAttribute("data-title");
      document.getElementById("modalServiceTitle").textContent = title;
      document.getElementById("modalServiceBadge").textContent = btn.getAttribute("data-category-label");
      document.getElementById("modalServiceDesc").textContent = btn.getAttribute("data-desc");
      document.getElementById("modalServiceTimeline").textContent = btn.getAttribute("data-timeline");

      const items = btn.getAttribute("data-deliverables").split("|");
      document.getElementById("modalServiceDeliverables").innerHTML = items
        .map((item) => `<li class="mb-2"><span class="text-lime fw-bold me-2">&#10003;</span>${item.trim()}</li>`)
        .join("");

      document.getElementById("modalServiceCta").href =
        `Lab8_ExerWondercontact.html?service=${encodeURIComponent(title)}`;
    });
  });
}

// 6. Interactive Consulting Quote Estimator (Lab8_ExerWonderservices.html)
function initCostEstimator() {
  const select = document.getElementById("estServiceType");
  const range = document.getElementById("estTeamSize");
  const label = document.getElementById("estTeamLabel");
  const sla = document.getElementById("estPrioritySla");
  const output = document.getElementById("estTotalCost");
  const bookBtn = document.getElementById("estBookBtn");
  if (!select || !range || !output) return;

  const update = () => {
    const base = parseInt(select.value, 10) || 2500;
    const squad = parseInt(range.value, 10) || 2;
    const mult = sla && sla.checked ? 1.25 : 1.0;

    label.textContent = `${squad} Senior Consultant${squad > 1 ? "s" : ""}`;
    output.textContent = `$${Math.round((base + squad * 1150) * mult).toLocaleString()}`;

    if (bookBtn) {
      const name = select.options[select.selectedIndex].text.split(" (")[0];
      bookBtn.href = `Lab8_ExerWondercontact.html?service=${encodeURIComponent(name)}`;
    }
  };

  select.addEventListener("change", update);
  range.addEventListener("input", update);
  if (sla) sla.addEventListener("change", update);
  update();
}

// 7. Contact Form Validation & Confirmation Modal (Lab8_ExerWondercontact.html)
function initContactForm() {
  const form = document.getElementById("ftContactForm");
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const preselected = params.get("service");
  const serviceSelect = document.getElementById("inquiryService");

  if (preselected && serviceSelect) {
    Array.from(serviceSelect.options).forEach((opt) => {
      if (opt.value.toLowerCase().includes(preselected.toLowerCase())) opt.selected = true;
    });
  }

  const msgInput = document.getElementById("inquiryMessage");
  const charCount = document.getElementById("messageCharCount");
  if (msgInput && charCount) {
    msgInput.addEventListener("input", () => {
      const len = msgInput.value.length;
      charCount.textContent = `${len} / 500 characters`;
      charCount.className = len >= 15 ? "small font-mono text-lime" : "small font-mono text-secondary";
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameEl = document.getElementById("inquiryName");
    const emailEl = document.getElementById("inquiryEmail");
    const msgEl = document.getElementById("inquiryMessage");

    const validName = nameEl.value.trim().length >= 2;
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim());
    const validService = serviceSelect.value !== "";
    const validMsg = msgEl.value.trim().length >= 15;

    toggleField(nameEl, validName);
    toggleField(emailEl, validEmail);
    toggleField(serviceSelect, validService);
    toggleField(msgEl, validMsg);

    if (!validName || !validEmail || !validService || !validMsg) return;

    document.getElementById("confirmTicketId").textContent = `FT-${Math.floor(100000 + Math.random() * 900000)}`;
    document.getElementById("confirmUserName").textContent = nameEl.value.trim();
    document.getElementById("confirmUserEmail").textContent = emailEl.value.trim();
    document.getElementById("confirmServiceName").textContent = serviceSelect.value;

    new bootstrap.Modal(document.getElementById("inquirySuccessModal")).show();
    form.reset();
    if (charCount) charCount.textContent = "0 / 500 characters";
    form.querySelectorAll(".is-valid").forEach((el) => el.classList.remove("is-valid"));
  });
}

function toggleField(el, isValid) {
  el.classList.toggle("is-valid", isValid);
  el.classList.toggle("is-invalid", !isValid);
}