import { useEffect, useRef } from "react";

// Quiet star field behind the whole page, with the odd comet going by.
// Full brightness over the hero, then it eases down to a dimmer sky as you
// scroll, so the stars never vanish. Stars drift slightly with scroll.
const Starfield = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, frame = 0;
    let stars: { x: number; y: number; r: number; a: number; s: number }[] = [];
    let comet: { x: number; y: number; vx: number; vy: number; life: number } | null = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((w * h) / 5200);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.1 + 0.2,
        a: Math.random() * Math.PI * 2,
        s: 0.004 + Math.random() * 0.012,
      }));
    };

    const DIM = 0.35; // brightness once you're past the hero
    const brightness = () => {
      const t = Math.min(Math.max((window.scrollY - h * 0.2) / (h * 0.8), 0), 1);
      const eased = t * t * (3 - 2 * t);
      return 1 - (1 - DIM) * eased;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const b = brightness();
      const shift = reduce ? 0 : window.scrollY * 0.08;
      for (const st of stars) {
        if (!reduce) st.a += st.s;
        const o = (0.25 + 0.55 * (0.5 + 0.5 * Math.sin(st.a))) * b;
        const y = (((st.y - shift) % h) + h) % h;
        ctx.fillStyle = `rgba(226, 232, 245, ${o})`;
        ctx.beginPath();
        ctx.arc(st.x, y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduce) {
        if (!comet && Math.random() < 0.004) {
          comet = { x: Math.random() * w * 0.7 + w * 0.3, y: -20, vx: -3.2, vy: 1.9, life: 1 };
        }
        if (comet) {
          const tail = 90;
          const g = ctx.createLinearGradient(
            comet.x, comet.y,
            comet.x - comet.vx * tail / 3.7, comet.y - comet.vy * tail / 3.7
          );
          g.addColorStop(0, `rgba(242, 184, 128, ${0.9 * comet.life * b})`);
          g.addColorStop(1, "rgba(242, 184, 128, 0)");
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(comet.x, comet.y);
          ctx.lineTo(comet.x - comet.vx * tail / 3.7, comet.y - comet.vy * tail / 3.7);
          ctx.stroke();
          comet.x += comet.vx;
          comet.y += comet.vy;
          if (comet.y > h * 0.8) comet.life -= 0.03;
          if (comet.life <= 0 || comet.x < -100) comet = null;
        }
        frame = requestAnimationFrame(draw);
      }
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    if (reduce) {
      window.addEventListener("resize", draw);
      window.addEventListener("scroll", draw, { passive: true });
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("resize", draw);
      window.removeEventListener("scroll", draw);
    };
  }, []);

  return <canvas className="starfield" ref={ref} aria-hidden="true" />;
};

export default Starfield;
