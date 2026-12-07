/* Aurora Blog · interactions */

(function () {
  "use strict";

  // Mark JS available so reveal styles only apply when scripting works
  document.documentElement.classList.add("js");

  // Mobile nav
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      links.classList.toggle("open", !open);
    });

    links.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        links.classList.remove("open");
      });
    });
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll(".reveal, .reveal-stagger");
  if (revealEls.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));

    // Fallback: reveal anything still hidden after load (print/fullPage capture)
    window.addEventListener("load", () => {
      setTimeout(() => {
        revealEls.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 1.2) {
            el.classList.add("visible");
            io.unobserve(el);
          }
        });
      }, 100);
    });
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // Nav background on scroll
  const nav = document.querySelector(".nav");
  if (nav) {
    const onScroll = () => {
      nav.style.boxShadow =
        window.scrollY > 8 ? "0 1px 0 var(--border)" : "none";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Newsletter form (front-end only)
  const form = document.querySelector(".cta-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input");
      const btn = form.querySelector("button");
      if (!input || !input.value.trim()) return;
      const original = btn.textContent;
      btn.textContent = "已订阅 ✓";
      btn.disabled = true;
      input.value = "";
      setTimeout(() => {
        btn.textContent = original;
        btn.disabled = false;
      }, 2400);
    });
  }
})();
