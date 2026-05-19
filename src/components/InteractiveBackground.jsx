"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";

const InteractiveBackground = () => {
  const canvasRef = useRef(null);
  const { theme, systemTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let particles = [];
    const numParticles = 1500; // Massively increased quantity

    let mouse = {
      x: null,
      y: null,
    };

    let currentCenterX =
      typeof window !== "undefined" ? window.innerWidth / 2 : 0;
    let currentCenterY =
      typeof window !== "undefined" ? window.innerHeight / 2 : 0;

    const currentTheme = theme === "system" ? systemTheme : theme;
    const isDark = currentTheme === "dark";

    const colors = isDark
      ? ["#3b82f6", "#8b5cf6", "#6366f1", "#4f46e5"]
      : ["#f97316", "#db2777", "#14b8a6", "#4f46e5"];

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener("mousemove", (event) => {
      mouse.x = event.x;
      mouse.y = event.y;
    });

    window.addEventListener("mouseout", () => {
      mouse.x = null;
      mouse.y = null;
    });

    window.addEventListener("resize", () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    });

    class Particle {
      constructor(index, maxParticles, color) {
        this.index = index;
        this.maxParticles = maxParticles;
        this.color = color;

        // Base Antigravity Spiral Pattern (Phyllotaxis)
        const angle = this.index * 2.39996;
        const radius = 15 * Math.sqrt(this.index); // Spread out massively wider

        this.baseOffsetX = Math.cos(angle) * radius;
        this.baseOffsetY = Math.sin(angle) * radius;

        // Parallax depth (0.2 to 1.0)
        this.depth = Math.random() * 0.8 + 0.2;

        // Physics variables
        this.x = window.innerWidth / 2 + this.baseOffsetX;
        this.y = window.innerHeight / 2 + this.baseOffsetY;
        this.vx = 0;
        this.vy = 0;

        // Organic idle floating variables (Faster floating)
        this.randomPhaseX = Math.random() * Math.PI * 2;
        this.randomPhaseY = Math.random() * Math.PI * 2;
        this.speedX = Math.random() * 0.015 + 0.008; // 5x faster
        this.speedY = Math.random() * 0.015 + 0.008; // 5x faster
        this.floatRadius = Math.random() * 30 + 10; // Moves around a larger area

        // Size and aesthetics
        this.size = (Math.random() * 1.5 + 0.5) * this.depth;
        const maxRadius = 35 * Math.sqrt(this.maxParticles);
        this.baseOpacity = Math.max(0.05, 1 - radius / maxRadius);
      }

      update(time, centerX, centerY) {
        // 1. Idle organic floating
        const floatX =
          Math.sin(time * this.speedX + this.randomPhaseX) * this.floatRadius;
        const floatY =
          Math.cos(time * this.speedY + this.randomPhaseY) * this.floatRadius;

        // The target position this particle WANTS to be at (centered around the cursor)
        const targetX = centerX + this.baseOffsetX + floatX;
        const targetY = centerY + this.baseOffsetY + floatY;

        // 2. Localized Mouse Repulsion (creates the circular boundary around cursor)
        if (mouse.x !== null) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);

          const interactionRadius = 350; // Larger circular gap around cursor

          if (distance < interactionRadius) {
            const force = (interactionRadius - distance) / interactionRadius;
            // Stronger repulsion for a cleaner circle
            const repelStrength = force * 3.0 * this.depth;

            this.vx -= (dx / distance) * repelStrength;
            this.vy -= (dy / distance) * repelStrength;
          }
        }

        // 3. Spring physics returning to target
        const spring = 0.015;
        const friction = 0.92; // Inertia and smooth slowing down

        this.vx += (targetX - this.x) * spring;
        this.vy += (targetY - this.y) * spring;

        this.vx *= friction;
        this.vy *= friction;

        this.x += this.vx;
        this.y += this.vy;
      }

      draw(centerX, centerY) {
        ctx.beginPath();

        // Orient dashes towards the dynamic center of the spiral
        const angleToCenter = Math.atan2(this.y - centerY, this.x - centerX);

        ctx.translate(this.x, this.y);
        ctx.rotate(angleToCenter);

        ctx.lineCap = "round";
        ctx.lineWidth = this.size;

        // Opacity drops off at edges and deeper particles are fainter
        ctx.globalAlpha = this.baseOpacity * this.depth;

        // Dash length based on velocity + base length (creates motion blur trail effect)
        const velocityStretch =
          Math.sqrt(this.vx * this.vx + this.vy * this.vy) * 0.5;
        const dashLength = this.size * 2 + velocityStretch;

        ctx.moveTo(-dashLength, 0);
        ctx.lineTo(dashLength, 0);

        ctx.strokeStyle = this.color;
        ctx.stroke();

        ctx.globalAlpha = 1.0;
        ctx.rotate(-angleToCenter);
        ctx.translate(-this.x, -this.y);
        ctx.closePath();
      }
    }

    function init() {
      particles = [];
      for (let i = 0; i < numParticles; i++) {
        let color = colors[Math.floor(Math.random() * colors.length)];
        particles.push(new Particle(i, numParticles, color));
      }
    }

    let time = 0;
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 1;

      // Smoothly track the mouse to center the spiral
      const targetCenterX = mouse.x !== null ? mouse.x : canvas.width / 2;
      const targetCenterY = mouse.y !== null ? mouse.y : canvas.height / 2;

      currentCenterX += (targetCenterX - currentCenterX) * 0.05;
      currentCenterY += (targetCenterY - currentCenterY) * 0.05;

      for (let i = 0; i < particles.length; i++) {
        particles[i].update(time, currentCenterX, currentCenterY);
        particles[i].draw(currentCenterX, currentCenterY);
      }
      animationFrameId = requestAnimationFrame(animate);
    }

    init();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme, systemTheme]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[-1]"
      style={{
        width: "100vw",
        height: "100vh",
      }}
    />
  );
};

export default InteractiveBackground;
