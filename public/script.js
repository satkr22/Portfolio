(function () {
  "use strict";

  const nav = document.getElementById("site-nav");
  const toggle = document.querySelector(".menu-toggle");

  function closeMenu() {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("open");
  }

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav.classList.toggle("open", open);
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      toggle.focus();
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 640) closeMenu();
  });
  document.addEventListener("click", event => {
    if (toggle.getAttribute("aria-expanded") === "true" &&
        !nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });

  const navLinks = Array.from(nav.querySelectorAll("a[href^='#']"));
  const sections = navLinks.map(link => document.querySelector(link.getAttribute("href")));
  let queued = false;

  function updateNav() {
    const scrollPoint = window.scrollY + Math.min(window.innerHeight * 0.4, 240);
    let current = null;
    for (const section of sections) {
      if (section && section.offsetTop <= scrollPoint) current = section.id;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) {
      current = "contact";
    }
    navLinks.forEach(link => {
      const active = link.getAttribute("href") === "#" + current;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    queued = false;
  }
  window.addEventListener("scroll", () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(updateNav);
    }
  }, { passive: true });
  updateNav();

  const copyButton = document.querySelector("[data-copy]");
  const feedback = document.getElementById("copy-feedback");
  let feedbackTimeout;
  copyButton.addEventListener("click", async () => {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(copyButton.dataset.copy);
      feedback.textContent = "Email address copied.";
      copyButton.querySelector("use").setAttribute("href", "#icon-check");
      copyButton.setAttribute("aria-label", "Email address copied");
    } catch {
      // File previews and non-secure contexts may not expose the clipboard.
      feedback.textContent = "Select the email address to copy it.";
    }
    clearTimeout(feedbackTimeout);
    feedbackTimeout = setTimeout(() => {
      feedback.textContent = "";
      copyButton.querySelector("use").setAttribute("href", "#icon-copy");
      copyButton.setAttribute("aria-label", "Copy email address");
    }, 3000);
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
