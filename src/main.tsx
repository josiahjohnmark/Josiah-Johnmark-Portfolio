import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Lenis from "lenis";
import "./index.css";
import App from "./App";

/* Initialize Lenis smooth scroll only on fine-pointer desktop devices
   so mobile touchscreens keep native hardware-accelerated scrolling */
const prefersReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasFinePointer =
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: fine)").matches;

if (hasFinePointer && !prefersReducedMotion) {
  const lenis = new Lenis({
    duration: 1.1,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  function raf(time: number) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  /* Expose lenis to window for other components */
  (window as unknown as { lenis: Lenis }).lenis = lenis;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
