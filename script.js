const nav = document.getElementById("nav");
const menuBtn = document.getElementById("menuBtn");
const primaryNav = document.getElementById("primaryNav");

const onScroll = () => {
  nav.classList.toggle("is-scrolled", window.scrollY > 8);
};

const setMenu = (open) => {
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  nav.classList.toggle("is-open", open);
};

onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

menuBtn.addEventListener("click", () => {
  setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

window.matchMedia("(min-width: 901px)").addEventListener("change", (event) => {
  if (event.matches) setMenu(false);
});

document.querySelectorAll(".faq-q").forEach((question) => {
  question.addEventListener("click", () => {
    const open = question.getAttribute("aria-expanded") === "true";
    question.setAttribute("aria-expanded", String(!open));
    document.getElementById(question.getAttribute("aria-controls")).hidden = open;
  });
});
