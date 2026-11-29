import { useEffect, useRef } from "react";

// A soft dot that trails the mouse. Only on devices with a real pointer.
const Cursor = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = ref.current!;
    const mouse = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let frame = 0;

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      const t = e.target as HTMLElement;
      el.classList.toggle("cursor-hide", !!t.closest("a, button"));
    };
    const loop = () => {
      pos.x += (mouse.x - pos.x) / 6;
      pos.y += (mouse.y - pos.y) / 6;
      el.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
      frame = requestAnimationFrame(loop);
    };
    document.addEventListener("mousemove", onMove);
    document.body.classList.add("has-cursor");
    loop();
    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div className="cursor" ref={ref} aria-hidden="true" />;
};

export default Cursor;
