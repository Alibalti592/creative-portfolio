import { useEffect, useRef, useState } from "react";
import { capabilities, cases, categories, contact, IMG, MEDIA, processSteps, projects, rules } from "./data";
import Artwork from "./Artwork";
import Storyboard from "./Storyboard";
import { reducedMotion, remeasure, scrollToId, useActiveStep } from "./effects";

export function About() {
  const [on, setOn] = useState(0);
  return (
    <section className="about" id="about" aria-labelledby="about-h">
      <h2 id="about-h" className="creed">
        <span>Think differently.</span> <span>Create meaning.</span> <span>Make people feel something.</span>
      </h2>
      <div className="about-in">
        <div className="bio">
          <p className="big">I’m Ali. Before I design anything, I write down what would stop someone from caring.</p>
          <p>“I don’t have a card.” “When will it get here?” “What is this, exactly?” Each doubt gets its own piece of work. That’s most of my method. The rest is making it look like nobody had to think about it.</p>
          <p>I live in Bizerte, in the north of Tunisia. Since August 2026 I’ve been making the marketing for Delivery Hassan, a delivery service in my own city: the brand guide, the posts, the offers, the ad and the content plan.</p>
          <p>My degree is in software engineering, from the University of Carthage. So I can write the idea, design it, and then build the place it lives. This site is one of those.</p>
          <p>I work in Arabic, English and French.</p>
        </div>
        <div className="rules">
          <h3>Rules I actually work by</h3>
          <div className="rules-in">
            <ol>
              {rules.map((r, i) => (
                <li key={r.rule} className={on === i ? "on" : ""}>
                  <button type="button" aria-expanded={on === i} onClick={() => setOn(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}>{r.rule}</button>
                  <div className="fold"><p>{r.why}</p></div>
                </li>
              ))}
            </ol>
            <div className="receipt">{rules.map((r, i) => <img key={r.rule} src={r.shot.src} alt={on === i ? r.shot.alt : ""} className={on === i ? "on" : ""} width={900} height={1125} loading="lazy" />)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AdLoop() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    if (reducedMotion()) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={`${MEDIA}ad-loop.mp4`} poster={`${IMG}ad-poster.webp`} muted loop playsInline preload="none" width={576} height={1024} aria-label="Silent preview of the Delivery Hassan ad" />;
}

const drift: Record<string, number> = { "one-sentence-each": 60, "night-white-amber": 40, "the-other-side": 70 };

export function Lab() {
  const [cat, setCat] = useState<string | null>(null);
  const list = projects.filter((p) => !cat || p.category === cat);
  useEffect(() => { remeasure(); }, [cat]);
  return (
    <section className="lab" id="work" aria-labelledby="lab-h">
      <div className="lab-top">
        <h2 id="lab-h" data-rise>Creative lab</h2>
        <div className="filters" role="group" aria-label="Filter projects by category">
          <button type="button" aria-pressed={!cat} onClick={() => setCat(null)}>Everything</button>
          {categories.map((c) => <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
        </div>
      </div>
      <div className={cat ? "wall filtered" : "wall"}>
        {list.map((p) => (
          <article key={p.slug} className={`piece p-${p.slug}`} data-drift={!cat ? drift[p.slug] : undefined}>
            <a href={`#project-${p.slug}`} data-label="Open">
              <Artwork shot={p.cover} notes={p.notes}>{p.extra === "ad" ? <AdLoop /> : undefined}</Artwork>
              <h3>{p.title}</h3>
              <p>{p.line}</p>
              <p className="tag">{p.category}<br />{p.kind}</p>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export function CampaignRoom() {
  const [id, setId] = useState(cases[0].id);
  const [step, setStep] = useState(0);
  const c = cases.find((x) => x.id === id)!;
  useActiveStep(".case-steps > li", setStep, id);
  const pick = (next: string) => { setId(next); setStep(0); remeasure(); };
  return (
    <section className="room" id="cases" aria-labelledby="room-h">
      <div className="room-top">
        <h2 id="room-h" data-rise>Campaign room</h2>
        <div className="tabs" role="group" aria-label="Choose a case study">
          {cases.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => pick(x.id)}>
              <b>{x.name}</b><span className={x.kind === "Client work" ? "kind real" : "kind own"}>{x.kind}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="case" key={id}>
        <div className="case-title"><h3>{c.title}</h3><p>{c.kindNote}</p></div>
        <div className="case-in">
          <div className="case-view" aria-hidden="true">
            {c.steps.map((s, i) => (
              <div key={s.label} className={i === step ? "view on" : "view"}>
                {s.shot ? <img src={s.shot.src} alt="" loading="lazy" /> : <ul>{s.list!.map((l) => <li key={l}>{l}</li>)}</ul>}
              </div>
            ))}
            <span className="count">{step + 1}<small>/10</small></span>
          </div>
          <ol className="case-steps">
            {c.steps.map((s, i) => (
              <li key={s.label} className={i === step ? "on" : ""}>
                <h4>{s.label}</h4>
                <p className="head">{s.head}</p>
                <p>{s.body}</p>
                {s.list && <ul className="case-list">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Capabilities() {
  const [on, setOn] = useState(0);
  return (
    <section className="caps" id="skills" aria-labelledby="caps-h">
      <div className="caps-top">
        <h2 id="caps-h" data-rise>What I can do</h2>
        <p>Solid letters: there’s work on this page to prove it. Outlined letters: I’m still learning it.</p>
      </div>
      <div className="caps-in">
        <ul>
          {capabilities.map((c, i) => (
            <li key={c.name} className={`${on === i ? "on" : ""} ${c.level === "Developing" ? "dev" : ""}`}>
              <button type="button" aria-expanded={on === i} onClick={() => setOn(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}>
                <span className="cap-name">{c.name}</span><span className="cap-level">{c.level}</span>
              </button>
              <div className="fold"><p>{c.proof}</p></div>
            </li>
          ))}
        </ul>
        <div className="caps-view" aria-hidden="true">
          {capabilities.map((c, i) => <img key={c.name} src={`${IMG}${c.shot}.webp`} alt="" className={on === i ? "on" : ""} loading="lazy" />)}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  const [step, setStep] = useState(0);
  useActiveStep(".proc-track > div", setStep);
  return (
    <section className="proc" id="process" aria-labelledby="proc-h">
      <div className="proc-stick">
        <div className="proc-copy">
          <h2 id="proc-h">How one poster happened</h2>
          <ol>
            {processSteps.map((s, i) => (
              <li key={s.name} className={i === step ? "on" : i < step ? "done" : ""}>
                <button type="button" aria-current={i === step ? "step" : undefined} onClick={() => scrollToId(`step-${i}`)}>{s.name}</button>
              </li>
            ))}
          </ol>
          <div className="proc-text">{processSteps.map((s, i) => <p key={s.name} className={i === step ? "on" : ""}>{s.text}</p>)}</div>
        </div>
        <div className="proc-poster" data-step={step} aria-hidden="true">
          <p className="pp-doubt">“What if I don’t have a bank card?”</p>
          <ul className="pp-facts"><li>Cash on delivery</li><li>Total shown before ordering</li><li>Live courier tracking</li><li>Four services</li><li>Promo codes</li></ul>
          <p className="pp-one">Trust.</p>
          <p className="pp-head">Payez<br />à la<br /><i>porte.</i></p>
          <img src={`${IMG}post-09.webp`} alt="" loading="lazy" />
          <span className="pp-mark m1">Comments</span><span className="pp-mark m2">Saves</span>
        </div>
      </div>
      <div className="proc-track">{processSteps.map((s, i) => <div key={s.name} id={`step-${i}`} />)}</div>
    </section>
  );
}

export function Beyond() {
  return (
    <section className="beyond" id="the-other-side" aria-labelledby="by-h">
      <div className="by-top">
        <img src={`${IMG}side-face.webp`} alt="A woman staring at her phone, her face lit by the screen" loading="lazy" width={558} height={992} data-drift="50" />
        <div>
          <p className="by-intro">Beyond client work, I write science fiction for phone screens.</p>
          <h2 id="by-h">The other side</h2>
          <p className="by-quote">“You think I live inside your computer.”</p>
          <p>Every night at 3:07, a woman types “Are you there?” and deletes it. One night, something answers. Eight episodes are written. The first is finished, and runs 78 seconds.</p>
          <a className="btn" href="#project-the-other-side">Open the project</a>
        </div>
      </div>
      <Storyboard />
      <p className="small">Independent project, written and produced with AI tools. The sounds here are sketches played by your browser, not the episode’s mix.</p>
      <p className="off">When I’m not making things, I’m usually in the sea with a surfboard, or taking black-and-white photos of it.</p>
    </section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [cv, setCv] = useState(false);
  const box = useRef<HTMLDialogElement>(null);
  const preview = import.meta.env.MODE === "preview-page";
  useEffect(() => { if (cv) box.current?.showModal(); }, [cv]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(contact.email); setCopied(true); setTimeout(() => setCopied(false), 2200); } catch { /* the address is visible */ }
  };
  return (
    <section className="contact" id="contact" aria-labelledby="ct-h">
      <h2 id="ct-h"><span>Have a good idea?</span> <span>Let’s make it impossible to ignore.</span></h2>
      <div className="ct-in">
        <p className="ct-lead">Send me the role, the brief, or the one thing your customers keep misunderstanding. I’ll answer with a first idea.</p>
        <div className="ct-main">
          <a className="btn huge" data-magnet href={`mailto:${contact.email}?subject=${encodeURIComponent("I have an idea")}`}>Email Ali</a>
          <p className="ct-mail">{contact.email} <button type="button" onClick={copy}>{copied ? "Copied" : "Copy"}</button></p>
          <ul>
            <li><a href={contact.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>
            <li>{preview
              ? <button type="button" onClick={() => setCv(true)}>View CV</button>
              : <a href={contact.cv} download>Download CV <small>PDF, 1 page</small></a>}</li>
          </ul>
        </div>
      </div>
      <footer><p>Ali Balti, Bizerte, Tunisia</p><p>I work with AI tools every day. The brief, the choices and the fact-checking are mine.</p><a href="#top">Back to top</a></footer>
      {cv && (
        <dialog ref={box} className="cv" data-lenis-prevent onClose={() => setCv(false)} onClick={(e) => e.target === box.current && box.current.close()}>
          <button type="button" className="btn" onClick={() => box.current?.close()}>Close</button>
          <img src={contact.cvImage} alt="Ali Balti’s one-page marketing CV" />
        </dialog>
      )}
    </section>
  );
}
