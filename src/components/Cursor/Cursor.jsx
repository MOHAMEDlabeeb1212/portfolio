// ============================================================
// src/components/Cursor/Cursor.jsx
// Custom animated cursor with dot + trailing ring effect
// ============================================================

import { useEffect, useRef, useState } from "react";
import "./Cursor.css";

const Cursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  // Track hover + click state for styling
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  // Ring lags behind dot for trailing effect
  const ringPos = useRef({ x: 0, y: 0 });
  const mouse = useRef({ x: 0, y: 0 });
  const rafId = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;

    // Smoothly animate ring toward mouse using lerp
    const animateRing = () => {
      ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.12;
      if (ring) {
        ring.style.left = `${ringPos.current.x}px`;
        ring.style.top = `${ringPos.current.y}px`;
      }
      rafId.current = requestAnimationFrame(animateRing);
    };
    rafId.current = requestAnimationFrame(animateRing);

    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (dot) {
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
      }
    };

    // Add hover effect when mouse is over clickable elements
    const onHoverIn = () => setHovering(true);
    const onHoverOut = () => setHovering(false);
    const onMouseDown = () => setClicking(true);
    const onMouseUp = () => setClicking(false);

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("mouseup", onMouseUp);

    // Apply hover detection to all interactive elements
    const interactives = document.querySelectorAll(
      "a, button, .btn-primary, .btn-secondary, [data-cursor-hover]"
    );
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", onHoverIn);
      el.addEventListener("mouseleave", onHoverOut);
    });

    // Use MutationObserver to catch dynamically added elements
    const observer = new MutationObserver(() => {
      const newInteractives = document.querySelectorAll(
        "a, button, .btn-primary, .btn-secondary, [data-cursor-hover]"
      );
      newInteractives.forEach((el) => {
        el.removeEventListener("mouseenter", onHoverIn);
        el.removeEventListener("mouseleave", onHoverOut);
        el.addEventListener("mouseenter", onHoverIn);
        el.addEventListener("mouseleave", onHoverOut);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseup", onMouseUp);
      cancelAnimationFrame(rafId.current);
      observer.disconnect();
    };
  }, []);

  // Hide cursor on mobile/touch devices
  if (window.matchMedia("(hover: none)").matches) return null;

  return (
    <>
      <div
        ref={dotRef}
        className={`cursor-dot ${hovering ? "hovering" : ""} ${clicking ? "clicking" : ""}`}
      />
      <div
        ref={ringRef}
        className={`cursor-ring ${hovering ? "hovering" : ""}`}
      />
    </>
  );
};

export default Cursor;
