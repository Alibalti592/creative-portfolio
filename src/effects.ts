import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

let lenis: Lenis | null = null;
export const lockScroll = (on: boolean) => {
  document.documentElement.classList.toggle("locked", on);
  if (on) lenis?.stop();
  else lenis?.start();
};
export const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { duration: 1.1 });
  else el.scrollIntoView();
};

/** Give every hero line the same height and let the font's width axis fill the row. */
export function fitHeadline() {
  document.querySelectorAll<HTMLElement>("[data-fit]").forEach((box) => {
    const lines = [...box.querySelectorAll<HTMLElement>("[data-line]")].filter((l) => l.offsetParent !== null);
    if (!lines.length) return;
    const width = box.clientWidth;
    const wide = !lines[0].parentElement!.classList.contains("narrow");
    const room = Math.min(window.innerHeight * (wide ? 0.66 : 0.52), Math.max(window.innerHeight - 300, 240));
    const size = Math.min(room / lines.length / 0.8, width * (wide ? 0.21 : 0.23));
    lines.forEach((line) => {
      line.style.fontSize = `${size}px`;
      let lo = 50;
      let hi = 150;
      for (let i = 0; i < 9; i++) {
        const mid = (lo + hi) / 2;
        line.style.fontStretch = `${mid}%`;
        if (line.scrollWidth > width || line.offsetWidth > width) hi = mid;
        else lo = mid;
      }
      line.style.fontStretch = `${lo}%`;
      line.dataset.stretch = String(lo);
      // Very narrow rows: shrink the type rather than overflow.
      if (line.offsetWidth > width) line.style.fontSize = `${(size * width) / line.offsetWidth}px`;
    });
  });
}

/** The cursor is a lens: over any [data-lens] it uncovers the strategy layer. */
function startLens() {
  const fine = finePointer();
  const still = reducedMotion();
  const root = document.documentElement;
  const dot = document.querySelector<HTMLElement>(".cursor");
  const ring = document.querySelector<HTMLElement>(".cursor-ring");
  const ringText = document.querySelector<HTMLElement>(".cursor-ring span");
  let mx = -200, my = -200, rx = -200, ry = -200, rr = 0, raf = 0, last = 0;
  let hovering: HTMLElement | null = null;
  type Lens = { el: HTMLElement; r: number };
  const seen = new Map<HTMLElement, Lens>();

  const io = new IntersectionObserver((entries) =>
    entries.forEach((e) => {
      const el = e.target as HTMLElement;
      if (e.isIntersecting) seen.set(el, seen.get(el) ?? { el, r: 0 });
      else seen.delete(el);
    })
  );
  const watch = () => document.querySelectorAll<HTMLElement>("[data-lens]").forEach((el) => io.observe(el));
  watch();
  const mo = new MutationObserver(watch);
  mo.observe(document.body, { childList: true, subtree: true });

  const move = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    if (mx < 0) { rx = e.clientX; ry = e.clientY; }
    mx = e.clientX; my = e.clientY;
    hovering = (e.target as Element | null)?.closest?.("a,button,input,select,video,[data-magnet]") as HTMLElement | null;
    root.classList.add("has-cursor");
  };
  const leave = () => { mx = my = -400; root.classList.remove("has-cursor"); };

  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const k = still ? 1 : 1 - Math.pow(0.0015, Math.min(now - last, 60) / 1000 * 1.6);
    last = now;
    rx += (mx - rx) * k; ry += (my - ry) * k;
    let target = 0;
    const strategy = root.dataset.view === "strategy";
    const boxes = [...seen.values()].map((l) => ({ l, b: l.el.getBoundingClientRect() }));
    boxes.forEach(({ l, b }) => {
      const auto = l.el.dataset.lens === "auto" && !fine;
      let x = rx - b.left, y = ry - b.top, want = 0;
      if (auto) {
        const t = still ? 1.2 : now / 1900;
        x = b.width * (0.5 + 0.34 * Math.sin(t)); y = b.height * (0.4 + 0.22 * Math.cos(t * 0.8));
        want = b.width * 0.24;
      } else if (fine && mx > b.left && mx < b.right && my > b.top && my < b.bottom) {
        // Buttons on top of the hero keep the normal cursor.
        if (!(hovering && l.el.contains(hovering) && hovering.dataset.plain !== undefined)) {
          want = Math.min(Math.max(b.width * 0.27, 110), l.el.dataset.lens === "auto" ? 210 : 230);
          target = want;
        }
      }
      if (strategy) { want = 0; target = 0; }
      if (l.r < 0.5 && want === 0) { if (l.r) { l.r = 0; l.el.style.setProperty("--r", "0px"); } return; }
      l.r += (want - l.r) * k;
      l.el.style.setProperty("--x", `${x}px`);
      l.el.style.setProperty("--y", `${y}px`);
      l.el.style.setProperty("--r", `${l.r}px`);
    });
    if (fine && dot && ring) {
      const over = hovering && !target ? 30 : 0;
      rr += ((target || over) - rr) * k;
      dot.style.transform = `translate(${mx}px,${my}px)`;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
      ring.style.setProperty("--d", `${Math.max(rr, 0) * 2}px`);
      if (ringText) ringText.textContent = target ? hovering?.dataset.label ?? "" : "";
    }
  };
  raf = requestAnimationFrame(tick);
  window.addEventListener("pointermove", move, { passive: true });
  document.addEventListener("pointerleave", leave);
  return () => {
    cancelAnimationFrame(raf); io.disconnect(); mo.disconnect();
    window.removeEventListener("pointermove", move);
    document.removeEventListener("pointerleave", leave);
    root.classList.remove("has-cursor");
  };
}

function startMagnets() {
  if (!finePointer() || reducedMotion()) return () => {};
  const els = [...document.querySelectorAll<HTMLElement>("[data-magnet]")];
  const off = els.map((el) => {
    const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      x((e.clientX - b.left - b.width / 2) * 0.25); y((e.clientY - b.top - b.height / 2) * 0.35);
    };
    const out = () => { x(0); y(0); };
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", out);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", out); };
  });
  return () => off.forEach((f) => f());
}

function reveal() {
  const root = document.documentElement;
  return new Promise<void>((done) => {
    if (!root.classList.contains("loading")) return done();
    const bar = document.querySelector<HTMLElement>(".loader");
    const imgs = [...document.querySelectorAll<HTMLImageElement>(".hero-work img")];
    let n = 0;
    const t0 = performance.now();
    const end = () => {
      bar?.style.setProperty("--p", "1");
      setTimeout(() => { root.classList.remove("loading"); root.classList.add("opened"); done(); }, 420);
    };
    const step = () => {
      n++;
      bar?.style.setProperty("--p", String(n / (imgs.length + 1)));
      if (n === imgs.length + 1) setTimeout(end, Math.max(0, 650 - (performance.now() - t0)));
    };
    document.fonts.ready.then(step);
    imgs.forEach((i) => (i.complete ? step() : (i.addEventListener("load", step, { once: true }), i.addEventListener("error", step, { once: true }))));
    setTimeout(() => { if (root.classList.contains("loading")) end(); }, 2600);
    try { sessionStorage.setItem("seen", "1"); } catch { /* private mode */ }
  });
}

export function useEffects() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const still = reducedMotion();
    let alive = true;
    const refit = () => { fitHeadline(); ScrollTrigger.refresh(); };
    let w = window.innerWidth;
    const onResize = () => {
      // Phones fire resize when the address bar hides: only a new width matters there.
      if (!finePointer() && window.innerWidth === w) return;
      w = window.innerWidth; refit();
    };
    fitHeadline();
    document.fonts.ready.then(() => alive && refit());
    window.addEventListener("resize", onResize);

    if (!still && finePointer()) {
      lenis = new Lenis({ lerp: 0.12, anchors: false });
      lenis.on("scroll", ScrollTrigger.update);
    }
    const drive = (t: number) => lenis?.raf(t * 1000);
    gsap.ticker.add(drive);
    gsap.ticker.lagSmoothing(0);

    const stopLens = startLens();
    const stopMagnets = startMagnets();

    const ctx = gsap.context(() => {
      if (still) return;
      reveal().then(() => {
        if (!alive) return;
        fitHeadline();
        if (window.scrollY > 200) return;
        gsap.from(".hero-work [data-line] > *", { scaleY: 0, transformOrigin: "50% 100%", duration: 0.9, ease: "power4.out", stagger: 0.05, clearProps: "transform,transformOrigin" });
        gsap.from(".hero-foot > *", { opacity: 0, y: 18, duration: 0.6, delay: 0.45, stagger: 0.08, clearProps: "all" });
      });
      // The philosophy opens up as you read it.
      if (window.innerWidth > 760) gsap.utils.toArray<HTMLElement>(".creed span").forEach((el, i) => {
        gsap.fromTo(el, { fontStretch: "50%" }, {
          fontStretch: `${[122, 136, 106][i]}%`, ease: "none",
          scrollTrigger: { trigger: el, start: "top 95%", end: "top 45%", scrub: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
        gsap.from(el, { clipPath: "inset(0 0 100% 0)", y: 50, duration: 0.9, ease: "power3.out", clearProps: "all", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });
      if (window.innerWidth > 900) {
        gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
          const d = Number(el.dataset.drift);
          gsap.fromTo(el, { y: d }, { y: -d, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });
      }
    });

    return () => {
      alive = false;
      window.removeEventListener("resize", onResize);
      gsap.ticker.remove(drive);
      lenis?.destroy(); lenis = null;
      stopLens(); stopMagnets(); ctx.revert();
    };
  }, []);
}

/** Re-measure scroll positions after the layout changes (filters, tabs). */
export const remeasure = () => requestAnimationFrame(() => ScrollTrigger.refresh());

export function useActiveStep(selector: string, onStep: (i: number) => void, key: unknown = 0) {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>(selector)];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && onStep(els.indexOf(e.target as HTMLElement))),
      { rootMargin: window.innerWidth > 760 ? "-48% 0px -48% 0px" : "-58% 0px -38% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selector, key]);
}
