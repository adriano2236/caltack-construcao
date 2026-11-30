import { useCallback } from "react";

const targets = [
  ".home-intro",
  ".home-card-grid > li",
  ".home-project",
  ".home-pillars > li",
  ".commercial-faq__list",
  ".quote-form",
  ".home-cta__inner",
  ".internal-section > h2",
  ".internal-split > img",
  ".internal-split > div > h2",
  ".internal-grid > li",
  ".internal-grid > article",
  ".internal-pillars > li",
].join(", ");

export default function useScrollEntrance() {
  return useCallback(main => {
    if (!main || !("IntersectionObserver" in window) || !Element.prototype.animate) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const running = new Set();
    const observer = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);

        if (motion.matches || target.matches(":focus-within")) continue;
        const animation = target.animate(
          [{ opacity: 0.78, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 320, easing: "ease-out" },
        );
        running.add(animation);
        animation.onfinish = () => running.delete(animation);
      }
    }, { rootMargin: "0px 0px -24px", threshold: 0.05 });

    function stopAnimations() {
      for (const animation of running) animation.cancel();
      running.clear();
    }

    for (const target of main.querySelectorAll(targets)) {
      if (target.getBoundingClientRect().top >= window.innerHeight) observer.observe(target);
    }
    motion.addEventListener("change", stopAnimations);
    main.addEventListener("focusin", stopAnimations);

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", stopAnimations);
      main.removeEventListener("focusin", stopAnimations);
      stopAnimations();
    };
  }, []);
}
