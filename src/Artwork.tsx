import type { ReactNode } from "react";
import type { Note, Shot } from "./data";

/** An artwork with its strategy underneath. The lens (or the switch) uncovers it. */
export default function Artwork({ shot, notes, children, eager }: { shot: Shot; notes: Note[]; children?: ReactNode; eager?: boolean }) {
  return (
    <div className="art" data-lens style={{ aspectRatio: `${shot.w} / ${shot.h}` }}>
      {children ?? <img src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} loading={eager ? "eager" : "lazy"} />}
      <div className="under">
        <img src={shot.src} alt="" width={shot.w} height={shot.h} loading="lazy" />
        {notes.map((n) => (
          <p key={n.text} style={{ left: `${n.x}%`, top: `${n.y}%` }}>{n.text}</p>
        ))}
      </div>
    </div>
  );
}
