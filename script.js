// Reveal-on-scroll for section heads, cards, projects, notes, gallery items.
(() => {
  const targets = document.querySelectorAll(
    ".section__head, .card, .reel__item, .project, .gallery__item, .note, .foot__big"
  );
  targets.forEach((el) => el.classList.add("reveal"));

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-in"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  targets.forEach((el) => io.observe(el));
})();

// Subtle tilt on hero title as you scroll
(() => {
  const title = document.querySelector(".hero__title");
  if (!title) return;
  let raf = 0;
  const onScroll = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      const y = Math.min(window.scrollY, 600);
      title.style.transform = `translateY(${y * -0.08}px)`;
      raf = 0;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
})();
