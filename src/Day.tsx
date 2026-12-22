import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Stage } from "./Stage";
import { clockTime } from "./logic.js";
import { href } from "./nav";
import { AROUND, DAY, EXTRAS } from "./site";

/** The index of the moment the clock has reached. */
const momentAt = (hour: number) => Math.max(0, DAY.reduce((found, m, i) => (hour >= m.hour - 0.3 ? i : found), 0));

export function Day() {
  const [hour, setHour] = useState(DAY[0].hour);
  const now = momentAt(hour);
  return (
    <div className="page day">
      <div className="wrap">
        <h1>A day at Vishram</h1>
        <p className="lead">Pick a moment, or slide the time under the house. The sun moves, the lamps come on and the fire is lit.</p>
        <div className="day-grid">
          <div className="bench">
            <Stage kind="house" hour={hour} onHour={setHour} />
          </div>
          <ol className="timeline">
            {DAY.map((m, i) => {
              const extra = EXTRAS.find((x) => x.id === m.extra);
              return (
                <li key={m.title} data-now={i === now || undefined}>
                  <button type="button" aria-pressed={i === now} onClick={() => setHour(m.hour)}>
                    <time>{clockTime(m.hour)}</time>
                    <span><b>{m.title}</b><small>{m.text}</small></span>
                  </button>
                  {extra && <a href={href(`stay/?x=${extra.id}`)}>Add {extra.name.toLowerCase()} to a stay<ArrowRight size={16} aria-hidden /></a>}
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <section className="section paper">
        <div className="wrap">
          <h2>Around us</h2>
          <ul className="around wide">
            {AROUND.map((a) => <li key={a.name}><b>{a.name}</b><span>{a.far}</span><small>{a.note}</small></li>)}
          </ul>
        </div>
      </section>
    </div>
  );
}
