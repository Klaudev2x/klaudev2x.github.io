const progress = document.querySelector(".scroll-progress");
const revealItems = document.querySelectorAll(".reveal");
const parallaxAsset = document.querySelector("[data-parallax]");
const currentYear = document.querySelector("#year");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16, rootMargin: "0px 0px -40px" }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  revealObserver.observe(item);
});

function updateScrollEffects() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progressWidth = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;

  if (progress) {
    progress.style.width = `${progressWidth}%`;
  }

  if (parallaxAsset && window.matchMedia("(min-width: 921px)").matches) {
    const motion = Math.min(scrollTop * 0.08, 46);
    parallaxAsset.style.transform = `translateY(calc(-50% + ${motion}px))`;
  }
}

let ticking = false;

window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateScrollEffects();
        ticking = false;
      });
      ticking = true;
    }
  },
  { passive: true }
);

updateScrollEffects();
