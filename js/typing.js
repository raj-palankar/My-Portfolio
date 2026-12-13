/* =========================
   HERO TYPING ANIMATION
========================= */

document.addEventListener("DOMContentLoaded", () => {
  const typingElement = document.querySelector(".typing");

  /* Prevents an error if Typed.js or the target element is unavailable. */
  if (!typingElement || typeof Typed === "undefined") {
    return;
  }

  new Typed(".typing", {
    strings: [
      "Frontend Developer",
      "UI Designer",
      "Full Stack Learner"
    ],
    typeSpeed: 75,
    backSpeed: 45,
    backDelay: 1800,
    startDelay: 350,
    loop: true,
    loopCount: Infinity,
    smartBackspace: true,
    showCursor: true,
    cursorChar: "|"
  });
});