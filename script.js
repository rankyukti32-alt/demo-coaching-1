// Demo Coaching website interactions
// Replace this number with the real coaching WhatsApp number (country code + number, no + or spaces).
const COACHING_WHATSAPP = "919876543210";

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle?.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
  menuToggle.textContent = opened ? "✕" : "☰";
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
  if (menuToggle) menuToggle.textContent = "☰";
}));

const admissionForm = document.getElementById("admissionForm");
admissionForm?.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("studentName").value.trim();
  const studentClass = document.getElementById("studentClass").value;
  const phone = document.getElementById("studentPhone").value.trim();
  const message = `Hello Demo Coaching! I want to enquire about admission.%0AName: ${encodeURIComponent(name)}%0AClass/Course: ${encodeURIComponent(studentClass)}%0AMobile: ${encodeURIComponent(phone)}`;
  document.getElementById("admissionMessage").textContent = "Opening WhatsApp with your enquiry. Please press Send in WhatsApp to submit it.";
  window.open(`https://wa.me/${COACHING_WHATSAPP}?text=${message}`, "_blank", "noopener");
});

const reviewBtn = document.getElementById("reviewBtn");
const reviewForm = document.getElementById("reviewForm");
reviewBtn?.addEventListener("click", () => {
  reviewForm.classList.toggle("hidden");
  reviewBtn.textContent = reviewForm.classList.contains("hidden") ? "Leave a review →" : "Close review form ↑";
});
reviewForm?.addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("reviewMessage").textContent = "Thank you! This demo shows the approval flow only. Connect a backend/admin panel to store and approve reviews.";
  reviewForm.reset();
});

// Keep contact actions consistent with the configured WhatsApp number.
document.querySelectorAll('a[href^="https://wa.me/"]').forEach(link => {
  link.href = `https://wa.me/${COACHING_WHATSAPP}`;
});
