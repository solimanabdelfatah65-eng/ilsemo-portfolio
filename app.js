const revealItems = document.querySelectorAll(".reveal");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    projectCards.forEach((card) => {
      const visible = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !visible);
      if (visible) {
        card.classList.remove("is-visible");
        requestAnimationFrame(() => card.classList.add("is-visible"));
      }
    });
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isOpen);
});
navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
    navigation.querySelectorAll("a").forEach((item) => item.classList.toggle("active", item === link));
  });
});

const comparison = document.querySelector(".comparison");
const comparisonHandle = document.querySelector(".comparison-handle");
let dragging = false;
function setComparisonPosition(clientX) {
  const bounds = comparison.getBoundingClientRect();
  const percentage = Math.min(85, Math.max(15, ((clientX - bounds.left) / bounds.width) * 100));
  comparison.style.setProperty("--split", `${percentage}%`);
  comparisonHandle.setAttribute("aria-valuenow", String(Math.round(percentage)));
}
comparisonHandle.addEventListener("pointerdown", (event) => {
  dragging = true;
  comparisonHandle.setPointerCapture(event.pointerId);
});
comparisonHandle.addEventListener("pointermove", (event) => {
  if (dragging) setComparisonPosition(event.clientX);
});
comparisonHandle.addEventListener("pointerup", () => { dragging = false; });
comparisonHandle.addEventListener("pointercancel", () => { dragging = false; });
comparisonHandle.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  const current = Number(comparisonHandle.getAttribute("aria-valuenow"));
  const next = Math.min(85, Math.max(15, current + (event.key === "ArrowRight" ? 5 : -5)));
  comparison.style.setProperty("--split", `${next}%`);
  comparisonHandle.setAttribute("aria-valuenow", String(next));
});

const canvas = document.querySelector(".particle-canvas");
const context = canvas.getContext("2d");
let particles = [];
let animationFrame;
function resizeCanvas() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * pixelRatio;
  canvas.height = window.innerHeight * pixelRatio;
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  particles = Array.from({ length: Math.min(55, Math.floor(window.innerWidth / 25)) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: Math.random() * 1.1 + 0.25,
    speed: Math.random() * 0.17 + 0.035,
    alpha: Math.random() * 0.45 + 0.12
  }));
}
function drawParticles() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles.forEach((particle) => {
    particle.y -= particle.speed;
    if (particle.y < -2) {
      particle.y = window.innerHeight + 2;
      particle.x = Math.random() * window.innerWidth;
    }
    context.beginPath();
    context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    context.fillStyle = `rgba(255, ${Math.floor(120 + particle.alpha * 50)}, ${Math.floor(120 + particle.alpha * 50)}, ${particle.alpha})`;
    context.fill();
  });
  animationFrame = requestAnimationFrame(drawParticles);
}
if (context && !reducedMotion) {
  resizeCanvas();
  drawParticles();
  window.addEventListener("resize", resizeCanvas);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(animationFrame);
    else drawParticles();
  });
}
