document.addEventListener("DOMContentLoaded", () => {
  // Cart state stored as { "Product Name": { price: Number, qty: Number } }
  const cart = {};

  // DOM References
  const cartBadgeEl = document.getElementById("cartBadge");
  const cartEmptyStateEl = document.getElementById("cartEmptyState");
  const cartItemsListEl = document.getElementById("cartItemsList");
  const cartTotalPriceEl = document.getElementById("cartTotalPrice");
  const deliveryNoteEl = document.getElementById("deliveryNote");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");

  const toastEl = document.getElementById("cartToast");
  const toastBodyEl = document.getElementById("cartToastBody");
  const cartToast = toastEl ? new bootstrap.Toast(toastEl, { delay: 3000 }) : null;

  // ---------------------------------------------------------
  // 1. Helper: Show Bootstrap Toast Confirmation
  // ---------------------------------------------------------
  function showToast(message) {
    if (!cartToast || !toastBodyEl) return;
    toastBodyEl.textContent = message;
    cartToast.show();
  }

  // ---------------------------------------------------------
  // 2. Render Cart Badge, Modal List & Total Amount
  // ---------------------------------------------------------
  function renderCart() {
    const itemNames = Object.keys(cart);
    let totalItems = 0;
    let totalPrice = 0;

    itemNames.forEach((name) => {
      totalItems += cart[name].qty;
      totalPrice += cart[name].price * cart[name].qty;
    });

    // Update navbar badge count
    if (cartBadgeEl) {
      cartBadgeEl.innerHTML = `${totalItems} <span class="visually-hidden">items in cart</span>`;
    }

    // Update modal body
    if (!cartItemsListEl || !cartEmptyStateEl || !cartTotalPriceEl) return;

    cartItemsListEl.innerHTML = "";

    if (itemNames.length === 0) {
      cartEmptyStateEl.classList.remove("d-none");
      cartItemsListEl.classList.add("d-none");
      cartTotalPriceEl.textContent = "RM 0.00";
      if (deliveryNoteEl) {
        deliveryNoteEl.innerHTML = 'Spend <strong>RM 100.00</strong> or more for free campus delivery.';
      }
      return;
    }

    cartEmptyStateEl.classList.add("d-none");
    cartItemsListEl.classList.remove("d-none");

    itemNames.forEach((name) => {
      const item = cart[name];
      const subtotal = item.price * item.qty;

      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center px-0";
      li.innerHTML = `
        <div>
          <div class="fw-semibold">${name}</div>
          <small class="text-muted">RM ${item.price.toFixed(2)} &times; ${item.qty}</small>
        </div>
        <div class="d-flex align-items-center gap-2">
          <span class="fw-bold text-primary">RM ${subtotal.toFixed(2)}</span>
          <button type="button" class="btn btn-sm btn-outline-secondary py-0 px-2 remove-item-btn" data-name="${name}" aria-label="Remove one ${name}">&minus;</button>
        </div>
      `;
      cartItemsListEl.appendChild(li);
    });

    cartTotalPriceEl.textContent = `RM ${totalPrice.toFixed(2)}`;

    // Free campus delivery threshold check (RM 100)
    if (deliveryNoteEl) {
      if (totalPrice >= 100) {
        deliveryNoteEl.innerHTML = '<span class="text-success fw-semibold">Unlocked: Free campus delivery!</span>';
      } else {
        const remaining = 100 - totalPrice;
        deliveryNoteEl.innerHTML = `Add <strong>RM ${remaining.toFixed(2)}</strong> more for free campus delivery.`;
      }
    }
  }

  // ---------------------------------------------------------
  // 3. "Add to Cart" Button Listeners
  // ---------------------------------------------------------
  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.getAttribute("data-name");
      const price = parseFloat(button.getAttribute("data-price")) || 0;

      if (!name) return;

      if (cart[name]) {
        cart[name].qty += 1;
      } else {
        cart[name] = { price, qty: 1 };
      }

      renderCart();
      showToast(`Added "${name}" (RM ${price.toFixed(2)}) to your cart.`);
    });
  });

  // Decrement item quantity inside the Cart Modal
  if (cartItemsListEl) {
    cartItemsListEl.addEventListener("click", (event) => {
      const target = event.target;
      if (target.classList.contains("remove-item-btn")) {
        const name = target.getAttribute("data-name");
        if (name && cart[name]) {
          cart[name].qty -= 1;
          if (cart[name].qty <= 0) {
            delete cart[name];
          }
          renderCart();
        }
      }
    });
  }

  // Clear Cart & Checkout Actions
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      Object.keys(cart).forEach((key) => delete cart[key]);
      renderCart();
      showToast("Cart cleared.");
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (Object.keys(cart).length === 0) {
        showToast("Your cart is empty — add an item first!");
        return;
      }
      const totalText = cartTotalPriceEl ? cartTotalPriceEl.textContent : "RM 0.00";
      Object.keys(cart).forEach((key) => delete cart[key]);
      renderCart();
      showToast(`Order placed (${totalText})! Campus delivery confirmed.`);
    });
  }

  // ---------------------------------------------------------
  // 4. Smooth Navigation, Mobile Auto-Close & Active ScrollSpy
  // ---------------------------------------------------------
  const navbarCollapseEl = document.getElementById("menu");
  const navLinks = document.querySelectorAll(".brand-navbar .nav-link");
  const sections = ["home", "products", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        event.preventDefault();
        targetSection.scrollIntoView({ behavior: "smooth" });

        if (navbarCollapseEl && navbarCollapseEl.classList.contains("show")) {
          const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapseEl);
          bsCollapse.hide();
        }
      }
    });
  });

  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 140;
    let activeId = "home";

    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        activeId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      if (link.getAttribute("href") === `#${activeId}`) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      } else {
        link.classList.remove("active");
        link.removeAttribute("aria-current");
      }
    });
  }, { passive: true });

  // ---------------------------------------------------------
  // 5. Contact Form Validation & Dynamic Footer Year
  // ---------------------------------------------------------
  const footerYearEl = document.getElementById("footerYear");
  if (footerYearEl) {
    footerYearEl.textContent = new Date().getFullYear();
  }

  const contactForm = document.getElementById("contactForm");
  const contactAlert = document.getElementById("contactSuccessAlert");
  const contactAlertText = document.getElementById("contactSuccessText");
  const closeContactAlertBtn = document.getElementById("closeContactAlert");

  if (closeContactAlertBtn && contactAlert) {
    closeContactAlertBtn.addEventListener("click", () => {
      contactAlert.classList.remove("show");
      contactAlert.classList.add("d-none");
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        return;
      }

      const senderName = document.getElementById("name").value.trim();
      if (contactAlert && contactAlertText) {
        contactAlertText.textContent = `Thanks, ${senderName}! Your message has been received by TechZone Support.`;
        contactAlert.classList.remove("d-none");
        contactAlert.classList.add("show");
      }

      contactForm.reset();
      contactForm.classList.remove("was-validated");
      showToast("Enquiry sent to TechZone!");
    });
  }
});