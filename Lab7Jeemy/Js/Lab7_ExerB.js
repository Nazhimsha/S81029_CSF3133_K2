// --- 1. Progress Bar Tracking for Form Fields ---
const fields = document.querySelectorAll(".track-field");
const formBar = document.getElementById("form-bar");
const progressText = document.getElementById("progress-text");
const readyMsg = document.getElementById("ready-msg");

function updateProgress() {
  let filledCount = 0;

  // Count how many of the 4 required fields have non-empty values
  fields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  // Each field represents 25%
  const percentage = filledCount * 25;
  formBar.style.width = percentage + "%";
  progressText.textContent = percentage + "% Completed";

  // Display ready message at 100%
  if (percentage === 100) {
    readyMsg.textContent = "Ready to submit!";
  } else {
    readyMsg.textContent = "";
  }
}

// Listen for typing or dropdown selection changes on each field
fields.forEach(function (field) {
  field.addEventListener("input", updateProgress);
  field.addEventListener("change", updateProgress);
});

// --- 2. Contact Button Interaction ---
const contactBtn = document.getElementById("contact-btn");
contactBtn.addEventListener("click", function () {
  alert("Contact Coach Nazhimshah at nazhim.coach@kampusfit.umt.edu.my");
});

// --- 3. Form Submission Feedback ---
const signupForm = document.getElementById("signup-form");
signupForm.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("Thank you for registering with KampusFit Club!");
});
