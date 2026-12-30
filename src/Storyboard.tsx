import { useEffect, useRef, useState } from "react";
import { storyboard } from "./data";
import { playCue } from "./sound";

function Drawn({ kind }: { kind: "news" | "line" | "strand" | "stars" }) {
  if (kind === "news")
    return (
      <div className="fr-news" aria-hidden="true">
        {["Can it replace you?", "It wrote this headline", "Nobody knows how it decides", "It writes like a person"].map((h) => <p key={h}>{h}</p>)}
        <p className="fr-alert">Do not reply to messages you did not start.</p>
      </div>
    );
  return (
    <svg viewBox="0 0 180 320" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="180" height="320" fill="#04070d" />
      {kind !== "stars" && <rect y="214" width="180" height="106" fill="#0a1522" />}
      {kind === "line" && (
        <>
          <path d="M96 0V214" stroke="#dfeeff" strokeWidth="1.6" />
          {[18, 34, 54, 76].map((r, i) => <ellipse key={r} cx="96" cy="216" rx={r} ry={r * 0.17} fill="none" stroke="#dfeeff" strokeWidth=".8" opacity={0.75 - i * 0.17} />)}
          <path d="M96 218V320" stroke="#dfeeff" strokeWidth="1.2" opacity=".28" strokeDasharray="7 4" />
        </>
      )}
      {kind === "strand" && (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M${80 + i * 5} 0C${64 + i * 11} 60 ${112 - i * 9} 120 ${78 + i * 6} 176S${100 - i * 3} 240 ${84 + i * 4} 262`} fill="none" stroke={i === 2 ? "#ffa21f" : "#8fa9c4"} strokeWidth={i === 2 ? 2.4 : 1.2} opacity={i === 2 ? 1 : 0.6} />
          ))}
          {[[82, 276], [97, 290], [88, 308]].map(([x, y]) => <circle key={y} cx={x} cy={y} r="1.8" fill="#dfeeff" opacity=".8" />)}
        </>
      )}
      {kind === "stars" && (
        <>
          <circle cx="68" cy="128" r="4.5" fill="#f4f8ff" />
          <circle cx="112" cy="128" r="4.5" fill="#04070d" stroke="#ffa21f" strokeWidth="1.3" />
          <text x="90" y="182" textAnchor="middle" fill="#f4f8ff" fontSize="13" letterSpacing="2.4" fontFamily="Instrument Serif, serif">THE OTHER SIDE</text>
        </>
      )}
    </svg>
  );
}

export default function Storyboard() {
  const rail = useRef<HTMLOListElement>(null);
  const [playing, setPlaying] = useState(-1);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const go = (d: number) => rail.current?.scrollBy({ left: d * rail.current.clientWidth * 0.7, behavior: "smooth" });
  return (
    <div className="board">
      <div className="board-top">
        <p>Episode 1, shot by shot. Press a frame to hear a sketch of its sound.</p>
        <div className="arrows">
          <button type="button" onClick={() => go(-1)} aria-label="Earlier frames">←</button>
          <button type="button" onClick={() => go(1)} aria-label="Later frames">→</button>
        </div>
      </div>
      <ol className="rail" ref={rail} tabIndex={0} aria-label="Storyboard, scrolls sideways"
        onKeyDown={(e) => { if (e.target === e.currentTarget && /Arrow(Left|Right)/.test(e.key)) { e.preventDefault(); go(e.key === "ArrowRight" ? 1 : -1); } }}>
        {storyboard.map((f, i) => (
          <li key={f.t}>
            <button type="button" className={playing === i ? "frame on" : "frame"} data-label="Listen"
              aria-label={`Hear ${f.t}: ${f.hear}`}
              onClick={() => { const s = playCue(f.cue); setPlaying(i); clearTimeout(timer.current); timer.current = window.setTimeout(() => setPlaying(-1), s * 1000); }}>
              {f.img ? <img src={f.img.src} alt={f.img.alt} loading="lazy" width={f.img.w} height={f.img.h} /> : f.draw && <Drawn kind={f.draw} />}
              {f.screen && <span className="fr-screen"><b>3:07</b>{f.screen}</span>}
              <span className="wave" aria-hidden="true"><i /><i /><i /><i /><i /></span>
            </button>
            <time>{f.t}</time>
            <p>{f.see}</p>
            <p className="hear">{f.hear}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
