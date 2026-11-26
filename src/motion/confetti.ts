interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  spin: number;
  colour: string;
}

const COUNT = 90;
const GRAVITY = 1500;
const DRAG = 0.985;
const LIFETIME_MS = 1900;

/**
 * One-off burst of small paper squares from a point of the viewport, on a
 * throwaway full-screen canvas that removes itself when the last one lands.
 * No-op under reduced motion or without a 2D canvas.
 */
export function burstConfetti(originX: number, originY: number, colours: string[]): void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) return;

  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(window.innerWidth * ratio);
  canvas.height = Math.round(window.innerHeight * ratio);
  canvas.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;z-index:90;pointer-events:none";
  canvas.setAttribute("aria-hidden", "true");
  context.scale(ratio, ratio);
  document.body.appendChild(canvas);

  const particles: Particle[] = Array.from({ length: COUNT }, (_, i) => {
    // Fan upwards: -150deg .. -30deg.
    const direction = (-150 + Math.random() * 120) * (Math.PI / 180);
    const speed = 500 + Math.random() * 900;
    return {
      x: originX + (Math.random() - 0.5) * 80,
      y: originY,
      vx: Math.cos(direction) * speed,
      vy: Math.sin(direction) * speed,
      size: 7 + Math.random() * 9,
      angle: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 14,
      colour: colours[i % colours.length],
    };
  });

  const startedAt = performance.now();
  let previous = startedAt;

  const draw = (now: number) => {
    const dt = Math.min(0.033, (now - previous) / 1000);
    previous = now;
    const age = now - startedAt;
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    context.globalAlpha = Math.min(1, (LIFETIME_MS - age) / 400);

    for (const particle of particles) {
      particle.vx *= DRAG;
      particle.vy = particle.vy * DRAG + GRAVITY * dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.angle += particle.spin * dt;

      context.save();
      context.translate(particle.x, particle.y);
      context.rotate(particle.angle);
      // Squash on one axis as it spins, like paper tumbling.
      context.scale(1, Math.cos(particle.angle * 1.7));
      context.fillStyle = particle.colour;
      context.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size);
      context.restore();
    }

    if (age < LIFETIME_MS) requestAnimationFrame(draw);
    else canvas.remove();
  };
  requestAnimationFrame(draw);
}
