import { useState } from "react";
import { IMG } from "./data";

const dishes = [
  { id: "crispy", label: "Crispy chicken" },
  { id: "pizza", label: "Pizza" },
  { id: "plat-chawarma", label: "Chawarma plate" },
];
const styles = ["Night", "White", "Ticket"] as const;

export default function PosterMachine() {
  const [style, setStyle] = useState<(typeof styles)[number]>("Night");
  const [price, setPrice] = useState("15");
  const [title, setTitle] = useState("Le menu du vendredi");
  const [dish, setDish] = useState("crispy");
  return (
    <div className="machine">
      <form onSubmit={(e) => e.preventDefault()}>
        <h3>Make one yourself</h3>
        <p>A small version of the tool. You choose the offer. The design rules stay locked.</p>
        <fieldset>
          <legend>Style</legend>
          <div className="seg">
            {styles.map((s) => (
              <label key={s}><input type="radio" name="style" checked={style === s} onChange={() => setStyle(s)} /><span>{s}</span></label>
            ))}
          </div>
        </fieldset>
        <label className="field">Price in dinars
          <input id="pm-price" inputMode="decimal" maxLength={4} value={price} onChange={(e) => setPrice(e.target.value.replace(/[^\d.,]/g, ""))} />
        </label>
        <label className="field">What’s on offer
          <input id="pm-title" maxLength={34} value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <label className="field">Dish
          <select id="pm-dish" value={dish} onChange={(e) => setDish(e.target.value)}>
            {dishes.map((d) => <option key={d.id} value={d.id}>{d.label}</option>)}
          </select>
        </label>
      </form>
      <div className={`mini mini-${style.toLowerCase()}`} role="img" aria-label={`Poster preview: ${title}, ${price || 0} dinars, ${style} style`}>
        <img src={`${IMG}${dish}.webp`} alt="" />
        <div className="mini-copy">
          <span className="mini-only">Seulement</span>
          <span className="mini-price">{price || "0"}<small>DT</small></span>
          <span className="mini-title">{title || "Votre offre"}</span>
        </div>
      </div>
    </div>
  );
}
