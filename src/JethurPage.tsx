import { useEffect, useRef, useState } from "react";
import { contact, projects } from "./data";
import { buyers, days, measures, moves, proofs, week } from "./jethur";
import { lockScroll } from "./effects";

const xs = [100, 300, 500, 700, 900];
const root = (x: number, i: number) => `M500 0C${500 + (i - 2) * 12} 90 ${x + (2 - i) * 34} 96 ${x} 240`;

export default function JethurPage({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [on, setOn] = useState(0);
  const b = buyers[on];
  useEffect(() => {
    if (!ref.current!.open) ref.current!.showModal();
    lockScroll(true);
    return () => lockScroll(false);
  }, []);
  const mail = `mailto:${contact.email}?subject=${encodeURIComponent("Jethur: let’s talk")}`;

  return (
    <dialog ref={ref} className="page jt" aria-labelledby="jt-h" data-lenis-prevent onCancel={(e) => { e.preventDefault(); onClose(); }}>
      <div className="page-bar"><span>A proposal for Jethur, by Ali Balti</span><button type="button" className="btn line" onClick={onClose} autoFocus>Close</button></div>

      <header className="jt-hero">
        <h2 id="jt-h">What I would bring to the team</h2>
        <p className="jt-big">Your platform does eight things. Your next customer has one problem.</p>
        <p className="jt-lead">Jethur means roots. So my strategy starts under the ground, with the questions people ask before they ever search for GRC software.</p>
      </header>

      <section className="jt-roots" aria-label="The strategy: one platform, five questions">
        <div className="jt-trunk"><strong>One platform</strong><span lang="ar" dir="rtl">جذور</span></div>
        <svg viewBox="0 0 1000 240" preserveAspectRatio="none" aria-hidden="true">
          {xs.map((x, i) => <path key={x} d={root(x, i)} className={i === on ? "on" : ""} />)}
          <path d={root(xs[on], on)} className="on" key={`top-${on}`} />
        </svg>
        <div className="jt-who" role="group" aria-label="Choose a buyer">
          {buyers.map((x, i) => <button key={x.who} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>{x.who}</button>)}
        </div>
        <div className="jt-answer" aria-live="polite">
          <div className="jt-post" key={on}>
            <p lang="ar" dir="rtl">{b.askAr}</p>
            <p>{b.ask}</p>
            <span>{b.area}</span>
          </div>
          <dl>
            <div><dt>What they ask</dt><dd>“{b.ask}”</dd></div>
            <div><dt>What we answer</dt><dd>{b.say}</dd></div>
            <div><dt>What I’d make</dt><dd>{b.make}</dd></div>
          </dl>
        </div>
        <p className="jt-note">These five questions are my starting assumptions. The first thing I’d do is check them with your sales team. The post is a sample, not published work.</p>
      </section>

      <section className="jt-moves">
        <h3>Three moves</h3>
        <ol>{moves.map((m) => <li key={m.h}><h4>{m.h}</h4><p>{m.p}</p></li>)}</ol>
      </section>

      <section className="jt-week">
        <h3>One problem a week</h3>
        <p className="jt-lead">Three posts, one story. Small enough for a small team to keep going.</p>
        <ol>{week.map((d) => <li key={d.day}><span>{d.day}</span><h4>{d.what}</h4><p>{d.p}</p></li>)}</ol>
      </section>

      <section className="jt-days">
        <h3>My first 90 days</h3>
        <ol>{days.map((d) => <li key={d.t}><span>{d.t}</span><h4>{d.h}</h4><p>{d.p}</p></li>)}</ol>
        <div className="jt-measure">
          <h4>What I’d report every month</h4>
          <ul>{measures.map((m) => <li key={m}>{m}</li>)}</ul>
          <p>No targets yet. A target without today’s number is a guess.</p>
        </div>
      </section>

      <section className="jt-proof">
        <h3>Why me</h3>
        <p className="jt-lead">I write it, design it and build the page it leads to. In Arabic, English and French.</p>
        <ul>
          {proofs.map((p) => {
            const c = projects.find((x) => x.slug === p.slug)!.cover;
            return <li key={p.slug}><a href={`#project-${p.slug}`}><img src={c.src} alt="" loading="lazy" width={c.w} height={c.h} /><b>{p.need}</b><span>{p.has}</span></a></li>;
          })}
        </ul>
      </section>

      <section className="jt-end">
        <p className="jt-big">Give me one question your customers keep asking. I’ll bring back the campaign.</p>
        <a className="btn huge" href={mail}>Email Ali</a>
        <p className="ct-mail">{contact.email}</p>
        <p className="jt-note">This is my own proposal, based only on what Jethur shows publicly on jethur.com. It isn’t an official Jethur page.</p>
      </section>
    </dialog>
  );
}
