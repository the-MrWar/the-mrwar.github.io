(() => {
  "use strict";

  const body = document.body;
  const languageToggle = document.getElementById("languageToggle");
  const languageLabel = document.getElementById("languageLabel");
  const introScreen = document.getElementById("introScreen");
  const siteHeader = document.getElementById("siteHeader");
  const progressBar = document.getElementById("scrollProgress");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setLanguage(language) {
    const selected = language === "fa" ? "fa" : "en";
    document.documentElement.lang = selected;
    document.documentElement.dir = selected === "fa" ? "rtl" : "ltr";
    body.classList.toggle("fa", selected === "fa");

    document.querySelectorAll("[data-en][data-fa]").forEach((element) => {
      element.textContent = element.dataset[selected];
    });

    languageLabel.textContent = selected === "en" ? "فارسی" : "English";
    languageToggle.setAttribute(
      "aria-label",
      selected === "en" ? "Switch to Persian" : "Switch to English"
    );

    try {
      localStorage.setItem("mw-language", selected);
    } catch (error) {
      // The site still works when browser storage is disabled.
    }
  }

  let savedLanguage = "en";
  try {
    savedLanguage = localStorage.getItem("mw-language") || "en";
  } catch (error) {
    savedLanguage = "en";
  }
  setLanguage(savedLanguage);

  languageToggle.addEventListener("click", () => {
    setLanguage(body.classList.contains("fa") ? "en" : "fa");
  });

  document.getElementById("year").textContent = String(new Date().getFullYear());

  function finishIntro() {
    body.classList.add("intro-finished");
    if (introScreen) {
      introScreen.classList.add("done");
      window.setTimeout(() => introScreen.remove(), 950);
    }
  }

  if (reducedMotion) {
    finishIntro();
  } else {
    window.setTimeout(finishIntro, 2550);
  }

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  function updateScrollUI() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.width = progress + "%";
    siteHeader.classList.toggle("scrolled", window.scrollY > 24);
  }

  let scrollQueued = false;
  window.addEventListener("scroll", () => {
    if (!scrollQueued) {
      scrollQueued = true;
      window.requestAnimationFrame(() => {
        updateScrollUI();
        scrollQueued = false;
      });
    }
  }, { passive: true });
  updateScrollUI();

  const particleLayer = document.getElementById("ambientParticles");
  if (particleLayer && !reducedMotion) {
    for (let index = 0; index < 17; index += 1) {
      const particle = document.createElement("span");
      particle.style.setProperty("--x", (4 + Math.random() * 92) + "%");
      particle.style.setProperty("--y", (8 + Math.random() * 84) + "%");
      particle.style.setProperty("--delay", (-Math.random() * 16) + "s");
      particle.style.setProperty("--duration", (12 + Math.random() * 13) + "s");
      particleLayer.appendChild(particle);
    }
  }
})();