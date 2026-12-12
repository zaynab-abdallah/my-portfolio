import { useEffect, useRef, type CSSProperties } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { projects } from "@/data/projects";
import profilePhoto from "@/img/WhatsApp Image 2026-10-16 at 12.59.10 AM.jpeg";

/**
 * Hero illustration: the full stack as three glass layers in CSS 3D.
 *
 *   Interface (violet)  ->  API (cyan)  ->  Data (amber)
 *
 * A request travels down through the layers and the response comes back up; each layer
 * lights up as it passes. The stack tilts towards the pointer (fine pointers only), sways
 * gently when idle, and its layers spread apart as the page scrolls.
 *
 * Content is real: the API layer lists FastAPI Blog endpoints, the data layer its users/posts tables.
 * Decorative for assistive tech (role="img" with a description); the hero text carries the content.
 * Performance: transforms/opacity only, one rAF loop that runs only while the stack is on screen.
 * Reduced motion: a static, assembled stack (no tilt, sway, spread, entrance or travelling request).
 */

const BASE_RX = 54; // tilt back (deg)
const BASE_RZ = -42; // turn (deg)

const api = projects.find((p) => p.endpoints?.length)?.endpoints?.slice(0, 4) ?? [];

const layerStyle = (index: number) => ({ "--i": index }) as CSSProperties;

const HeroStack = ({ className = "" }: { className?: string }) => {
  const sceneRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || prefersReducedMotion) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const target = { x: 0, y: 0, spread: 0 };
    const current = { x: 0, y: 0, spread: 0 };
    let frame = 0;
    let running = false;

    const onPointer = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      target.spread = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.75)));
    };

    const tick = (time: number) => {
      const ease = 0.07;
      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;
      current.spread += (target.spread - current.spread) * 0.1;
      const sway = Math.sin(time / 2600) * 2.5;
      scene.style.setProperty("--rx", `${(BASE_RX - current.y * 7).toFixed(2)}deg`);
      scene.style.setProperty("--rz", `${(BASE_RZ + current.x * 10 + sway).toFixed(2)}deg`);
      scene.style.setProperty("--spread", current.spread.toFixed(3));
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      scene.dataset.active = "true";
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      scene.dataset.active = "false";
      cancelAnimationFrame(frame);
    };

    // Run only while the stack is visible
    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    observer.observe(scene);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (finePointer) window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [prefersReducedMotion]);

  return (
    <div className={className}>
      <div
        ref={sceneRef}
        role="img"
        aria-label="Illustration of an application stack: an interface layer built with React, an API layer built with FastAPI, and a PostgreSQL data layer, with a request passing through them."
        className="stack-scene"
        data-motion={prefersReducedMotion ? "off" : "on"}
      >
        <div className="stack-stage">
          <div className="stack-rig">
            {/* Ground: grid plane and shadow under the stack */}
            <div className="stack-floor" />

            {/* Data layer (bottom) */}
            <div className="stack-layer" data-layer="data" style={layerStyle(0)}>
              <div className="stack-plate">
                <span className="stack-tag">Data · PostgreSQL</span>
                <div className="mt-4 flex items-start gap-4">
                  <div className="stack-table">
                    <p className="stack-table-name">users</p>
                    <p>id</p>
                    <p>email</p>
                  </div>
                  <span className="stack-relation" />
                  <div className="stack-table" data-hit="true">
                    <p className="stack-table-name">posts</p>
                    <p>id</p>
                    <p>title</p>
                    <p>user_id</p>
                  </div>
                </div>
                <span className="stack-port" />
              </div>
              <span className="stack-edge stack-edge-front" />
              <span className="stack-edge stack-edge-side" />
            </div>

            {/* API layer (middle) */}
            <div className="stack-layer" data-layer="api" style={layerStyle(1)}>
              <div className="stack-plate">
                <span className="stack-tag">API · FastAPI</span>
                <ul className="mt-3 space-y-1.5 font-mono text-[11px]">
                  {api.map((endpoint, index) => (
                    <li key={`${endpoint.method} ${endpoint.path}`} className="stack-route" data-hit={index === 1 ? "true" : undefined}>
                      <span className="stack-method">{endpoint.method}</span>
                      <span className="truncate">{endpoint.path}</span>
                    </li>
                  ))}
                </ul>
                <span className="stack-port" />
              </div>
              <span className="stack-edge stack-edge-front" />
              <span className="stack-edge stack-edge-side" />
            </div>

            {/* Interface layer (top) */}
            <div className="stack-layer" data-layer="ui" style={layerStyle(2)}>
              <div className="stack-plate">
                <span className="stack-tag">Interface · React</span>
                <div className="stack-ui-card mt-3">
                  <img src={profilePhoto} alt="" width={64} height={64} decoding="async" className="stack-avatar" />
                  <div className="min-w-0">
                    <p className="font-display text-[15px] font-semibold leading-tight">Zaynab Shaltout</p>
                    <p className="text-[11px] opacity-70">Full-Stack Developer</p>
                  </div>
                </div>
                <div className="mt-3 flex gap-1.5 text-[10px] font-medium">
                  <span className="stack-chip">React</span>
                  <span className="stack-chip">Next.js</span>
                  <span className="stack-chip">Tailwind CSS</span>
                </div>
                <span className="stack-port" />
              </div>
              <span className="stack-edge stack-edge-front" />
              <span className="stack-edge stack-edge-side" />
            </div>

            {/* The pipe through the layers, and the request/response travelling along it */}
            <span className="stack-pipe" />
            <span className="stack-packet stack-packet-request">
              <span />
            </span>
            <span className="stack-packet stack-packet-response">
              <span />
            </span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <ul aria-hidden="true" className="mt-2 flex justify-center gap-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
        <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary" />Interface</li>
        <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-highlight" />API</li>
        <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-data" />Data</li>
      </ul>
    </div>
  );
};

export default HeroStack;
