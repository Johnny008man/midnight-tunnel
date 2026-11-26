const nav = document.getElementById("nav");
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

const onScroll = () => {
  nav.classList.toggle("is-scrolled", window.scrollY > 8);
};

onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    const open = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!open));
    mobileMenu.hidden = open;
  });

  mobileMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuBtn.setAttribute("aria-expanded", "false");
      mobileMenu.hidden = true;
    }
  });
}
