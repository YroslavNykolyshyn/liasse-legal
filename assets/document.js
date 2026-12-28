const progress = document.getElementById("reading-progress");
const links = [...document.querySelectorAll(".toc a")];
const sections = links.map((link) => document.querySelector(link.hash));

function update() {
  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;

  progress.style.transform = `scaleX(${ratio})`;

  // The last sections can be too short to ever reach the top of the window.
  const line = 120 + Math.max(0, ratio - 0.9) * 10 * (window.innerHeight - 120);
  const current = sections.findLastIndex(
    (section) => section.getBoundingClientRect().top <= line
  );

  links.forEach((link, index) => {
    if (index === current) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("scroll", update, { passive: true });
window.addEventListener("resize", update);
update();
