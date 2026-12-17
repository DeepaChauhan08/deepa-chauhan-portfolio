
import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../lib/theme';

const PERSPECTIVE = 1500;

type Ring = {
  items: string[];
  at: number;
  r: number;
  elev: number;
  roll: number;
  speed: number;
};

export default function TechOrbit({ rings: groups }: { rings: string[][] }) {
  const stage = useRef<HTMLDivElement>(null);
  const figureWrap = useRef<HTMLDivElement>(null);
  const backSvg = useRef<SVGSVGElement>(null);
  const frontSvg = useRef<SVGSVGElement>(null);
  const pills = useRef<(HTMLSpanElement | null)[]>([]);

  const rings: Ring[] = [
    { items: groups[0] ?? [], at: 0.3, r: 0.82, elev: 16, roll: -9, speed: 9 },
    { items: groups[1] ?? [], at: 0.5, r: 1, elev: 12, roll: 6, speed: -7 },
    { items: groups[2] ?? [], at: 0.7, r: 0.9, elev: 18, roll: -3, speed: 8 },
  ];

  const flat = rings.flatMap((ring, ri) =>
    ring.items.map((name, k) => ({ name, ri, k }))
  );

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const st = stage.current!;
    const ringAngle = rings.map((_, i) => i * 40);

    let boost = 0;
    let dragging = false;
    let lastX = 0;
    let visible = false;
    let raf = 0;
    let last = performance.now();
    let W = 0;
    let H = 0;
    let figH = 0;
    let figW = 0;
    let figTop = 0;
    let Rmax = 0;
    let cometA = 0;
    let figureRotation = 0;

    const layout = () => {
      W = st.clientWidth;
      H = st.clientHeight;

      // Larger central figure
      figH = H * 1.18;
      figW = figH * 0.58;
      figTop = H - figH;

      Rmax = Math.min(
        W * (W < 640 ? 0.47 : 0.4),
        H * 0.62
      );

      const fw = figureWrap.current!;

      fw.style.height = `${figH}px`;
      fw.style.width = `${figW}px`;
      fw.style.left = `${(W - figW) / 2}px`;
      fw.style.top = `${figTop}px`;

      for (const svg of [backSvg.current!, frontSvg.current!]) {
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      }
    };

    const project = (ring: Ring, a: number) => {
      const R = Rmax * ring.r;
      const rad = (a * Math.PI) / 180;
      const e = (ring.elev * Math.PI) / 180;

      const lx = R * Math.cos(rad);
      const lz = R * Math.sin(rad);

      let x = lx;
      let y = lz * Math.sin(e);
      const z = lz * Math.cos(e);
      const ro = (ring.roll * Math.PI) / 180;

      [x, y] = [
        x * Math.cos(ro) - y * Math.sin(ro),
        x * Math.sin(ro) + y * Math.cos(ro),
      ];

      const s = PERSPECTIVE / (PERSPECTIVE - z);
      const cx = W / 2;
      const cy = figTop + figH * ring.at;

      return { x: cx + x * s, y: cy + y * s, z, s, R };
    };

    const ns = 'http://www.w3.org/2000/svg';

    const pathEls = rings.map(() => {
      const back = document.createElementNS(ns, 'path');
      const front = document.createElementNS(ns, 'path');
      const cometB = document.createElementNS(ns, 'circle');
      const cometF = document.createElementNS(ns, 'circle');

      back.setAttribute('class', 'orbit-path orbit-path--back');
      front.setAttribute('class', 'orbit-path orbit-path--front');
      cometB.setAttribute('class', 'orbit-comet');
      cometF.setAttribute('class', 'orbit-comet');

      backSvg.current!.append(back, cometB);
      frontSvg.current!.append(front, cometF);

      return { back, front, cometB, cometF };
    });

    const render = () => {
      rings.forEach((ring, ri) => {
        let dB = '';
        let dF = '';
        let prevFront: boolean | null = null;

        for (let i = 0; i <= 96; i++) {
          const p = project(ring, (i / 96) * 360);
          const front = p.z >= 0;

          const seg = `${prevFront === front ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`;

          if (front) dF += seg;
          else dB += seg;

          prevFront = front;
        }

        const el = pathEls[ri];
        el.back.setAttribute('d', dB);
        el.front.setAttribute('d', dF);

        const c = project(
          ring,
          cometA * (ri % 2 ? -1 : 1) * (1 + ri * 0.25) + ri * 120
        );

        const onFront = c.z >= 0;

        for (const [node, show] of [
          [el.cometF, onFront],
          [el.cometB, !onFront],
        ] as const) {
          node.setAttribute('cx', c.x.toFixed(1));
          node.setAttribute('cy', c.y.toFixed(1));
          node.setAttribute('r', (3 * c.s).toFixed(2));
          node.style.opacity = show ? '1' : '0';
        }
      });

      flat.forEach((it, idx) => {
        const el = pills.current[idx];
        if (!el) return;

        const ring = rings[it.ri];

        const p = project(
          ring,
          ringAngle[it.ri] + (it.k / ring.items.length) * 360
        );

        const depth = (p.z / p.R + 1) / 2;

        el.style.transform =
          `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) ` +
          `translate(-50%, -50%) scale(${(p.s * (0.82 + depth * 0.22)).toFixed(3)})`;

        el.style.zIndex = String(
          p.z >= 0
            ? 30 + Math.round(depth * 20)
            : 1 + Math.round(depth * 3)
        );

        el.style.opacity = (0.28 + depth * 0.72).toFixed(3);

        const b = (
          p.z < 0
            ? Math.min(2.4, (-p.z / p.R) * 2.4)
            : 0
        ).toFixed(1);

        if (el.dataset.blur !== b) {
          el.dataset.blur = b;
          el.style.filter = +b > 0.05 ? `blur(${b}px)` : '';
        }
      });
    };

    const loop = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;

      boost *= Math.pow(0.04, dt);

      rings.forEach((ring, i) => {
        ringAngle[i] += (reduced ? 0 : ring.speed) * dt +
          boost * dt * Math.sign(ring.speed);
      });

      cometA += (reduced ? 0 : 70) * dt + Math.abs(boost) * dt * 0.5;

      // Slowly rotate the central figure in 3D
      if (!reduced) {
        figureRotation += dt * 18;
      }

      if (figureWrap.current) {
        figureWrap.current.style.transform =
          `perspective(900px) rotateY(${Math.sin(figureRotation * 0.04) * 18}deg)`;
      }

      render();

      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    const start = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    let lastY = window.scrollY;

    const onScroll = () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;

      if (!visible || reduced) return;

      boost = Math.max(-260, Math.min(260, boost + dy * 1.2));
    };

    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      st.setPointerCapture(e.pointerId);
      start();
    };

    const move = (e: PointerEvent) => {
      if (!dragging) return;

      const dx = e.clientX - lastX;
      lastX = e.clientX;

      boost = Math.max(-260, Math.min(260, boost + dx * 2));
    };

    const up = () => {
      dragging = false;
    };

    const key = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;

      e.preventDefault();
      boost = e.key === 'ArrowLeft' ? -200 : 200;
      start();
    };

    st.addEventListener('pointerdown', down);
    st.addEventListener('pointermove', move);
    st.addEventListener('pointerup', up);
    st.addEventListener('pointercancel', up);
    st.addEventListener('keydown', key);

    window.addEventListener('scroll', onScroll, { passive: true });

    const vis = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;

      if (visible) {
        start();
      } else {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });

    vis.observe(st);

    const ro = new ResizeObserver(() => {
      layout();
      render();
    });

    ro.observe(st);

    layout();
    render();

    return () => {
      cancelAnimationFrame(raf);
      vis.disconnect();
      ro.disconnect();

      pathEls.forEach((p) =>
        Object.values(p).forEach((n) => n.remove())
      );

      window.removeEventListener('scroll', onScroll);
      st.removeEventListener('pointerdown', down);
      st.removeEventListener('pointermove', move);
      st.removeEventListener('pointerup', up);
      st.removeEventListener('pointercancel', up);
      st.removeEventListener('keydown', key);
    };
  }, [groups]);

  return (
    <div
      ref={stage}
      tabIndex={0}
      role="img"
      aria-label={`Deepa at the centre of three skill orbits: ${groups.flat().join(', ')}. Scroll, drag or use arrow keys to move the rings.`}
      data-cursor="pull"
      data-cursor-label="Spin"
      className="orbit-stage relative h-[78svh] max-h-[760px] min-h-[520px] cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing md:h-[94svh] md:max-h-[980px] md:min-h-[640px]"
    >
      <div aria-hidden="true" className="orbit-floor" />

      <svg
        ref={backSvg}
        aria-hidden="true"
        className="absolute inset-0 z-[5] h-full w-full"
      />

      <div
        ref={figureWrap}
        className="spin-figure absolute z-10"
        aria-hidden="true"
      >
        <img
          src="/assets/deepa-orbit.webp"
          alt=""
          className="block h-full w-full object-contain"
        />
      </div>

      <svg
        ref={frontSvg}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[29] h-full w-full"
      />

      {flat.map((it, i) => (
        <span
          key={`${it.ri}-${it.name}`}
          ref={(el) => {
            pills.current[i] = el;
          }}
          aria-hidden="true"
          className="orbit-pill absolute top-0 left-0 flex items-center gap-2 rounded-full border border-line bg-bg px-3 py-1.5 text-[12px] whitespace-nowrap shadow-[var(--shadow)] md:px-4 md:py-2 md:text-[15px]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-fg"
            style={{ opacity: 0.35 + it.ri * 0.3 }}
          />
          {it.name}
        </span>
      ))}
    </div>
  );
}
