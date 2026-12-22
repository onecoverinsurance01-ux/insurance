// One Cover interactive and motion enhancements
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const quoteForm = document.getElementById("quoteForm");
if (quoteForm) {
  quoteForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!quoteForm.reportValidity()) return;
    const data = new FormData(quoteForm);
    const message = document.getElementById("formMessage");
    if (message) {
      message.textContent = `Thank you, ${data.get("name")}. Your enquiry has been recorded in this demo. Connect this form to your email, CRM or WhatsApp number to receive enquiries.`;
    }
    quoteForm.reset();
  });
}

// Scroll reveals: graceful fallback keeps all content visible without IntersectionObserver.
const motionOK = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (motionOK && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js-motion");
  const revealTargets = [
    ".intro-grid > *", ".section-heading > *", ".service-card",
    ".product-card", ".why-visual", ".why-copy > *", ".quote-band-inner > *",
    ".partners-heading > *", ".partner-logo", ".contact-grid > *",
    ".intro .container > *"
  ];
  const elements = [...new Set(revealTargets.flatMap(selector => [...document.querySelectorAll(selector)]))];
  elements.forEach((element, index) => {
    element.classList.add("reveal");
    if (element.matches(".why-visual,.intro-grid > :first-child")) element.classList.add("reveal-left");
    if (element.matches(".why-copy,.intro-grid > :last-child")) element.classList.add("reveal-right");
    element.style.setProperty("--reveal-delay", `${(index % 4) * 85}ms`);
  });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  elements.forEach(element => observer.observe(element));
}

// Slim reading-progress indicator.
const progress = document.createElement("div");
progress.className = "scroll-progress";
progress.setAttribute("aria-hidden", "true");
progress.innerHTML = "<span></span>";
document.body.appendChild(progress);
const progressBar = progress.querySelector("span");
let ticking = false;
function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const amount = scrollable > 0 ? window.scrollY / scrollable : 0;
  progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, amount))})`;
  ticking = false;
}
window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(updateProgress);
    ticking = true;
  }
}, { passive: true });
updateProgress();
