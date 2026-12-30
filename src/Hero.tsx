import type { ReactNode } from "react";
import { IMG, projects } from "./data";

type Slot = { slug: string; img: string; pos: string; w: number };
const slots: Record<string, Slot> = {
  a: { slug: "hungry", img: "ad-poster.webp", pos: "50% 56%", w: 0.98 },
  b: { slug: "the-other-side", img: "side-bed.webp", pos: "40% 36%", w: 0.86 },
};

function Layer({ under }: { under?: boolean }) {
  const slot = (k: string): ReactNode => {
    const s = slots[k];
    const title = projects.find((p) => p.slug === s.slug)!.title;
    return (
      <a className="slot" href={`#project-${s.slug}`} data-label="Open" aria-label={`Open project: ${title}`} style={{ width: `${s.w}em` }}>
        <img src={`${IMG}${s.img}`} alt="" style={{ objectPosition: s.pos }} />
      </a>
    );
  };
  const line = (...parts: ReactNode[]) => (
    <span data-line className="line">{parts.map((p, i) => (typeof p === "string" ? <span key={i} aria-hidden="true">{p}</span> : <span key={i}>{p}</span>))}</span>
  );
  if (under)
    return (
      <>
        <div className="headline" data-fit>
          <div className="wide">{line("WHO IS IT FOR?")}{line("WHAT STOPS THEM?")}{line("WHAT COMES NEXT?")}</div>
          <div className="narrow">{line("WHO IS")}{line("IT FOR?")}{line("WHAT")}{line("STOPS")}{line("THEM?")}</div>
        </div>
        <div className="hero-foot">
          <p className="hero-lead">I answer these before I design anything. The rest is decoration.</p>
          <p className="hero-id"><strong>You’re looking underneath.</strong> On this site, lime is always the thinking behind the work.</p>
          <span className="btn">See the work</span>
        </div>
      </>
    );
  return (
    <>
      <div className="headline" data-fit>
        <div className="wide">
          {line("CREATIVITY", slot("a"), "IS")}
          {line("NOT DECORATION.")}
          {line("IT’S", slot("b"), "A STRATEGY.")}
        </div>
        <div className="narrow">
          {line("CREATIVITY")}
          {line("IS", slot("a"), "NOT")}
          {line("DECORATION.")}
          {line("IT’S", slot("b"), "A")}
          {line("STRATEGY.")}
        </div>
      </div>
      <div className="hero-foot">
        <p className="hero-lead">I explore ideas, build concepts and create digital experiences designed to connect with people.</p>
        <p className="hero-id"><strong>Ali Balti.</strong> Creative marketing from Bizerte, Tunisia: strategy, words, design, video and web.</p>
        <a className="btn" href="#work">See the work</a>
      </div>
    </>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top" data-lens="auto">
      <h1 className="sr">Creativity is not decoration. It’s a strategy.</h1>
      <div className="hero-work"><Layer /></div>
      <div className="under hero-under" aria-hidden="true"><Layer under /></div>
    </section>
  );
}
