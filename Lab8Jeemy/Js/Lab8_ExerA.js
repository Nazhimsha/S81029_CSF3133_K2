document.addEventListener("DOMContentLoaded", () => {
  // Room nightly rate lookup table (MYR)
  const ROOM_RATES = {
    "Garden Room": 180,
    "Sea View Deluxe": 280,
    "Family Chalet": 420
  };

  // Helper to show a Bootstrap Toast notification
  const toastEl = document.getElementById("resortToast");
  const toastBodyEl = document.getElementById("resortToastBody");
  const resortToast = toastEl ? new bootstrap.Toast(toastEl, { delay: 3500 }) : null;

  function showToast(message) {
    if (!resortToast || !toastBodyEl) return;
    toastBodyEl.textContent = message;
    resortToast.show();
  }

  // ---------------------------------------------------------
  // 1. Dynamic Current Year in Footer
  // ---------------------------------------------------------
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ---------------------------------------------------------
  // 2. Smooth Scrolling & Auto-Closing Mobile Menu on Tap
  // ---------------------------------------------------------
  const navbarCollapseEl = document.getElementById("mainNavbar");
  const navLinks = document.querySelectorAll(".brand-navbar .nav-link");

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        event.preventDefault();
        targetSection.scrollIntoView({ behavior: "smooth" });

        // Close collapsible mobile menu if open
        if (navbarCollapseEl && navbarCollapseEl.classList.contains("show")) {
          const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapseEl);
          bsCollapse.hide();
        }
      }
    });
  });

  // ---------------------------------------------------------
  // 3. ScrollSpy: Highlight Active Nav Link for Visible Section
  // ---------------------------------------------------------
  const sectionIds = ["home", "about", "rooms", "contact"];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateActiveNavOnScroll() {
    const scrollPosition = window.scrollY + 140;
    let currentSectionId = "home";

    sections.forEach((section) => {
      if (scrollPosition >= section.offsetTop) {
        currentSectionId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (href === `#${currentSectionId}`) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      } else {
        link.classList.remove("active");
        link.removeAttribute("aria-current");
      }
    });
  }

  window.addEventListener("scroll", updateActiveNavOnScroll, { passive: true });
  updateActiveNavOnScroll();

  // ---------------------------------------------------------
  // 4. Live Stay Cost Estimator & Minimum Check-in Date
  // ---------------------------------------------------------
  const roomSelect = document.getElementById("roomType");
  const nightsInput = document.getElementById("numNights");
  const checkInInput = document.getElementById("checkInDate");
  const specialRequestInput = document.getElementById("specialRequest");
  const estimatedTotalEl = document.getElementById("estimatedTotal");

  // Set minimum check-in date to today
  if (checkInInput) {
    const todayIso = new Date().toISOString().split("T")[0];
    checkInInput.setAttribute("min", todayIso);
  }

  function updateEstimatedTotal() {
    if (!roomSelect || !nightsInput || !estimatedTotalEl) return;
    const selectedRoom = roomSelect.value;
    const nights = parseInt(nightsInput.value, 10);

    if (selectedRoom && ROOM_RATES[selectedRoom] && nights > 0) {
      const total = ROOM_RATES[selectedRoom] * nights;
      estimatedTotalEl.textContent = `RM ${total.toLocaleString()} (${nights} night${nights > 1 ? "s" : ""})`;
    } else {
      estimatedTotalEl.textContent = "Select a room to calculate";
    }
  }

  if (roomSelect) roomSelect.addEventListener("change", updateEstimatedTotal);
  if (nightsInput) nightsInput.addEventListener("input", updateEstimatedTotal);

  // ---------------------------------------------------------
  // 5. "Book" Room Buttons & "Today's Offer" Modal Pre-fill
  // ---------------------------------------------------------
  document.querySelectorAll(".book-room-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const chosenRoom = button.getAttribute("data-room");
      if (roomSelect && chosenRoom) {
        roomSelect.value = chosenRoom;
        updateEstimatedTotal();
      }
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
      showToast(`${chosenRoom} selected — complete your details below.`);
    });
  });

  const claimOfferBtn = document.getElementById("claimOfferBtn");
  if (claimOfferBtn) {
    claimOfferBtn.addEventListener("click", () => {
      if (roomSelect) {
        roomSelect.value = "Sea View Deluxe";
        updateEstimatedTotal();
      }
      if (specialRequestInput && !specialRequestInput.value.includes("PERMAI20")) {
        specialRequestInput.value = "Promo Code: PERMAI20 (20% Midweek Offer + Sunset Hi-Tea)";
      }
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
      showToast("Promo code PERMAI20 applied to Sea View Deluxe!");
    });
  }

  // ---------------------------------------------------------
  // 6. Bootstrap 5 Form Validation & Success Alert
  // ---------------------------------------------------------
  const bookingForm = document.getElementById("bookingForm");
  const successAlert = document.getElementById("bookingSuccessAlert");
  const successText = document.getElementById("bookingSuccessText");
  const closeSuccessAlertBtn = document.getElementById("closeSuccessAlert");

  if (closeSuccessAlertBtn && successAlert) {
    closeSuccessAlertBtn.addEventListener("click", () => {
      successAlert.classList.remove("show");
      successAlert.classList.add("d-none");
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!bookingForm.checkValidity()) {
        bookingForm.classList.add("was-validated");
        showToast("Please complete all required booking fields.");
        return;
      }

      // Gather summary details for the confirmation banner
      const guestName = document.getElementById("fullName").value.trim();
      const chosenRoom = roomSelect.value;
      const checkIn = checkInInput.value;
      const nights = parseInt(nightsInput.value, 10) || 1;
      const totalCost = (ROOM_RATES[chosenRoom] || 0) * nights;

      if (successAlert && successText) {
        successText.textContent = `Thank you, ${guestName}! Your enquiry for ${chosenRoom} (${nights} night${nights > 1 ? "s" : ""} starting ${checkIn}, estimated RM ${totalCost.toLocaleString()}) has been received. Our front desk will reply shortly.`;
        successAlert.classList.remove("d-none");
        successAlert.classList.add("show");
      }

      showToast("Booking enquiry sent successfully!");
      bookingForm.reset();
      bookingForm.classList.remove("was-validated");
      updateEstimatedTotal();
    });
  }
});