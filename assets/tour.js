const video = document.getElementById("tour-video");
const play = document.getElementById("tour-play");
const steps = [...document.querySelectorAll(".steps button")];
const starts = steps.map((step) => Number(step.dataset.start));
let pausedByVisitor = matchMedia("(prefers-reduced-motion: reduce)").matches;

function start() {
  // Browsers can refuse to autoplay, for example in battery saver mode.
  video.play().catch(() => {});
}

function highlight() {
  const current = starts.findLastIndex((time) => video.currentTime >= time);

  steps.forEach((step, index) => {
    if (index === current) {
      step.setAttribute("aria-current", "true");
    } else {
      step.removeAttribute("aria-current");
    }
  });
}

steps.forEach((step, index) => {
  step.addEventListener("click", () => {
    video.currentTime = starts[index] + 0.05;
    pausedByVisitor = false;
    video.scrollIntoView({ block: "nearest" });
    start();
  });
});

play.addEventListener("click", () => {
  pausedByVisitor = !video.paused;
  if (pausedByVisitor) {
    video.pause();
  } else {
    start();
  }
});

video.addEventListener("play", () => { play.textContent = "Pause"; });
video.addEventListener("pause", () => { play.textContent = "Play demo"; });
video.addEventListener("timeupdate", highlight);
video.addEventListener("seeked", highlight);

play.textContent = "Play demo";
play.hidden = false;

const visibility = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) {
    video.pause();
  } else if (!pausedByVisitor) {
    start();
  }
}, { threshold: 0.4 });

visibility.observe(video);
