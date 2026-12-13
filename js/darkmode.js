/* =========================
   DARK / LIGHT THEME TOGGLE
========================= */

document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.querySelector("#theme-toggle");
  const themeIcon = themeToggle?.querySelector("i");
  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersLightTheme = window.matchMedia(
    "(prefers-color-scheme: light)"
  ).matches;

  /**
   * Updates the page theme, icon and accessibility label.
   */
  function setTheme(theme) {
    const isLightTheme = theme === "light";

    document.body.classList.toggle("light-theme", isLightTheme);

    if (themeIcon) {
      themeIcon.className = isLightTheme
        ? "fa-solid fa-sun"
        : "fa-solid fa-moon";
    }

    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        isLightTheme ? "Switch to dark mode" : "Switch to light mode"
      );

      themeToggle.setAttribute(
        "title",
        isLightTheme ? "Switch to dark mode" : "Switch to light mode"
      );
    }

    localStorage.setItem("portfolio-theme", theme);
  }

  /**
   * Uses a visitor's saved setting. If one does not exist,
   * the device color-scheme preference is used.
   */
  const initialTheme = savedTheme || (prefersLightTheme ? "light" : "dark");
  setTheme(initialTheme);

  /**
   * Switches between dark and light themes.
   */
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = document.body.classList.contains("light-theme")
        ? "dark"
        : "light";

      setTheme(nextTheme);
    });
  }
});