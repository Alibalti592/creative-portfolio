import { useEffect, useRef } from "react";
import { MEDIA, projects, type Project, type Shot } from "./data";
import Artwork from "./Artwork";
import Storyboard from "./Storyboard";
import PosterMachine from "./PosterMachine";
import { lockScroll } from "./effects";

const Figure = ({ s }: { s: Shot }) => (
  <figure><img src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" />{s.note && <figcaption>{s.note}</figcaption>}</figure>
);

function Extra({ p }: { p: Project }) {
  switch (p.extra) {
    case "ad":
      return (
        <div className="x-ad">
          <video src={`${MEDIA}ad.mp4`} poster={p.cover.src} controls playsInline preload="none" width={576} height={1024} aria-label="Delivery Hassan ad, 16 seconds, in French" />
          <ol>
            <li><b>0 to 2 seconds.</b> “Faim ? On arrive.” A need, then an answer.</li>
            <li><b>2 to 13 seconds.</b> Five dishes, one box. Each gets its own name, its restaurant and its colour.</li>
            <li><b>13 to 16 seconds.</b> The box opens one last time, and the app comes out. “Commandez, on livre.”</li>
          </ol>
        </div>
      );
    case "grid":
      return <div className="x-grid">{p.shots.map((s) => <Figure key={s.src} s={s} />)}</div>;
    case "guide":
      return (
        <div className="x-guide">
          <div className="swatches">
            <div style={{ background: "#0f1013", color: "#f4f1ea" }}><b>Night</b>#0F1013</div>
            <div style={{ background: "#fff" }}><b>White</b>#FFFFFF</div>
            <div style={{ background: "#ffb020" }}><b>Amber</b>#FFB020, once per post</div>
          </div>
          <div className="banned">
            <h3>Words the brand can’t use</h3>
            <p aria-label="Banned: 24/7, partout, gratuit, delivery times, fees, number of restaurants"><s>24/7</s> <s>partout</s> <s>gratuit</s></p>
            <p className="small">“Partout” means everywhere and “gratuit” means free. Delivery times, fees and the number of restaurants are out too. The app can’t guarantee them, so the brand stays quiet.</p>
          </div>
          <div className="x-grid">{p.shots.map((s) => <Figure key={s.src} s={s} />)}</div>
        </div>
      );
    case "machine":
      return (
        <>
          <PosterMachine />
          <p className="small x-label">Below: sample posters from the full tool. The offers in them are made up.</p>
          <div className="x-grid">{p.shots.map((s) => <Figure key={s.src} s={s} />)}</div>
        </>
      );
    case "side":
      return (
        <>
          <Storyboard />
          <p className="small x-label">Stills generated with AI tools. The other frames are redrawn here as sketches.</p>
        </>
      );
    default:
      return <div className={p.shots.length === 4 ? "x-grid four" : "x-stack"}>{p.shots.map((s) => <Figure key={s.src} s={s} />)}</div>;
  }
}

export default function ProjectPage({ slug, onClose }: { slug: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const i = projects.findIndex((p) => p.slug === slug);
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  useEffect(() => {
    const d = ref.current!;
    if (!d.open) d.showModal();
    lockScroll(true);
    return () => { lockScroll(false); };
  }, []);
  useEffect(() => { ref.current?.scrollTo(0, 0); }, [slug]);

  return (
    <dialog ref={ref} className="page" aria-labelledby="page-title" data-lenis-prevent onCancel={(e) => { e.preventDefault(); onClose(); }}>
      <div className="page-in" key={slug}>
        <div className="page-bar">
          <span>{p.kind}</span>
          <button type="button" className="btn line" onClick={onClose} autoFocus>Close</button>
        </div>
        <header className="page-head">
          <h2 id="page-title">{p.title}</h2>
          <p className="page-line">{p.line}</p>
          <dl>
            <div><dt>Category</dt><dd>{p.category}</dd></div>
            <div><dt>For</dt><dd>{p.client}</dd></div>
          </dl>
        </header>
        <div className={`page-cover ${p.cover.w > p.cover.h ? "is-wide" : "is-tall"}`}>
          <Artwork shot={p.cover} notes={p.notes} eager />
          <div className="insight">
            <h3>Concept and insight</h3>
            <p>{p.insight}</p>
          </div>
        </div>
        <div className="facts">
          <div><h3>Creative objective</h3><p>{p.objective}</p></div>
          <div><h3>Target audience</h3><p>{p.audience}</p></div>
          <div><h3>Visual direction</h3><p>{p.direction}</p></div>
          <div><h3>Execution</h3><p>{p.execution}</p></div>
        </div>
        <Extra p={p} />
        <div className="ends">
          <div><h3>Deliverables</h3><ul>{p.deliverables.map((d) => <li key={d}>{d}</li>)}</ul></div>
          <div><h3>Results</h3><p>{p.results}</p>{p.link && <a className="btn" href={p.link.href} target="_blank" rel="noopener">{p.link.label}</a>}</div>
        </div>
        <a className="next" href={`#project-${next.slug}`}>
          <span>Next project</span><strong>{next.title}</strong>
          <img src={next.cover.src} alt="" loading="lazy" />
        </a>
      </div>
    </dialog>
  );
}
