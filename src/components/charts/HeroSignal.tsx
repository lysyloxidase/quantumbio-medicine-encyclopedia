"use client";

import { useEffect, useRef } from "react";

export function HeroSignal() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    let frame = 0;
    let animation = 0;

    function resize() {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.floor(canvas.clientWidth * ratio);
      canvas.height = Math.floor(canvas.clientHeight * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function draw() {
      frame += 0.012;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      context.clearRect(0, 0, width, height);
      context.fillStyle = "#020617";
      context.fillRect(0, 0, width, height);

      for (let band = 0; band < 5; band += 1) {
        context.beginPath();
        const yBase = height * (0.22 + band * 0.13);
        for (let x = 0; x <= width; x += 8) {
          const y = yBase + Math.sin(x * 0.012 + frame * (band + 1)) * (18 + band * 3);
          if (x === 0) {
            context.moveTo(x, y);
          } else {
            context.lineTo(x, y);
          }
        }
        context.strokeStyle = band % 2 === 0 ? "rgba(6, 182, 212, 0.46)" : "rgba(139, 92, 246, 0.38)";
        context.lineWidth = 1.4;
        context.stroke();
      }

      for (let i = 0; i < 62; i += 1) {
        const x = ((i * 137 + frame * 620) % (width + 120)) - 60;
        const y = height * (0.15 + ((i * 47) % 70) / 100);
        const pulse = 0.5 + Math.sin(frame * 4 + i) * 0.5;
        context.beginPath();
        context.arc(x, y, 1.6 + pulse * 2.2, 0, Math.PI * 2);
        context.fillStyle = i % 3 === 0 ? "rgba(16, 185, 129, 0.6)" : "rgba(226, 232, 240, 0.42)";
        context.fill();
      }

      animation = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animation);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas aria-hidden="true" className="hero-canvas" ref={canvasRef} />;
}
