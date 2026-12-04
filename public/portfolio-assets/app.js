const filters = [...document.querySelectorAll(".filter")];
const projects = [...document.querySelectorAll(".project-card")];
const visibleCount = document.querySelector("#visible-count");
const topButton = document.querySelector("#to-top");

function applyFilter(category) {
  let shown = 0;
  projects.forEach((project) => {
    const visible = category === "all" || project.dataset.category === category;
    project.classList.toggle("hidden", !visible);
    if (visible) shown += 1;
  });
  visibleCount.textContent = String(shown).padStart(2, "0");
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    applyFilter(button.dataset.filter);
  });
  button.setAttribute("aria-pressed", String(button.classList.contains("active")));
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".project-card, .section-heading, .about-grid, .stack-layout, .contact-inner, .journey-card, .credential-card").forEach((element) => {
  element.classList.add("reveal");
  revealObserver.observe(element);
});

window.addEventListener("scroll", () => {
  topButton.classList.toggle("visible", window.scrollY > 520);
}, { passive: true });
topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
document.querySelector("#year").textContent = String(new Date().getFullYear());

