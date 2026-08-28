export function initSlider() {
  const root = document.getElementById("testimonials");
  if (!root) return;

  const track = root.querySelector("[data-slider-track]");
  const slides = root.querySelectorAll("[data-slider-slide]");
  const prevBtn = root.querySelector("[data-slider-prev]");
  const nextBtn = root.querySelector("[data-slider-next]");
  const dotsContainer = root.querySelector("[data-slider-dots]");
  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  let timer = null;

  // Tạo dots chỉ mục bằng JS
  if (dotsContainer) {
    dotsContainer.innerHTML = "";
    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `h-2.5 rounded-full transition-all duration-300 ${i === 0 ? "w-8 bg-brand-600 dark:bg-brand-100" : "w-2.5 bg-line dark:bg-line-invert"}`;
      dot.setAttribute("aria-label", `Chuyển tới đánh giá ${i + 1}`);
      dot.addEventListener("click", () => go(i));
      dotsContainer.appendChild(dot);
    });
  }

  function updateDots() {
    if (!dotsContainer) return;
    const dots = dotsContainer.querySelectorAll("button");
    dots.forEach((dot, i) => {
      if (i === currentIndex) {
        dot.className =
          "h-2.5 w-8 rounded-full bg-brand-600 dark:bg-brand-100 transition-all duration-300";
      } else {
        dot.className =
          "h-2.5 w-2.5 rounded-full bg-line dark:bg-line-invert transition-all duration-300";
      }
    });
  }

  function go(next) {
    currentIndex = (next + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    slides.forEach((s, i) => {
      s.toggleAttribute("inert", i !== currentIndex);
    });
    updateDots();
  }

  function start() {
    stop();
    timer = setInterval(() => go(currentIndex + 1), 5000);
  }

  function stop() {
    if (timer) clearInterval(timer);
  }

  if (prevBtn)
    prevBtn.addEventListener("click", () => {
      go(currentIndex - 1);
      start();
    });
  if (nextBtn)
    nextBtn.addEventListener("click", () => {
      go(currentIndex + 1);
      start();
    });

  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);
  root.addEventListener("focusin", stop);
  root.addEventListener("focusout", start);
  document.addEventListener("visibilitychange", () =>
    document.hidden ? stop() : start(),
  );

  go(0);
  start();
}
