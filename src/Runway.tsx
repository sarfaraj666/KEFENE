import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, Heart } from "lucide-react";
import { items, money, useShop } from "./store";
import { Photo } from "./products";
import "./runway.css";

const titles = [
  "The City Edit",
  "Soft Focus",
  "After Hours",
  "Earth Tones",
  "Gallery Opening",
  "Off Duty",
  "Morning Light",
  "Clean Lines",
  "Olive Grove",
  "Soft Contrast",
  "Weekend Layers",
  "Warm Clay",
];
const wrap = (i: number) => (i + titles.length) % titles.length;

export function Runway() {
  const [active, set] = useState(0);
  const drag = useRef<number | null>(null);
  const moved = useRef(false);
  const { buy, toggle, wish } = useShop();
  const pieces = items.slice(8 + active * 2, 10 + active * 2);
  function step(n: number) {
    set((i) => wrap(i + n));
  }
  return (
    <section
      className="rw"
      id="runway"
      aria-label="Try the look"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          step(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div
        className="rw-stage"
        tabIndex={0}
        aria-label="Swipe or use arrow keys to explore outfits"
        onPointerDown={(e) => {
          drag.current = e.clientX;
          moved.current = false;
        }}
        onPointerMove={(e) => {
          if (drag.current !== null && Math.abs(e.clientX - drag.current) > 12)
            moved.current = true;
        }}
        onPointerCancel={() => (drag.current = null)}
        onPointerUp={(e) => {
          if (drag.current !== null && Math.abs(e.clientX - drag.current) > 35)
            step(e.clientX < drag.current ? 1 : -1);
          drag.current = null;
        }}
        onClickCapture={(e) => {
          if (moved.current && e.detail) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
      >
        <div className="rw-heading">
          <small>Kefene &nbsp; / &nbsp; {pieces[0].gender}swear</small>
          <h2>
            Try the <em>Look.</em>
          </h2>
        </div>
        <div className="rw-cast">
          {titles.map((name, i) => {
            const half = Math.floor(titles.length / 2);
            const delta = wrap(i - active + half) - half;
            return (
              <div
                key={name}
                className="rw-model"
                data-offset={delta}
                aria-hidden={Math.abs(delta) > 1}
              >
                <button
                  tabIndex={Math.abs(delta) > 1 ? -1 : 0}
                  aria-label={delta ? "View " + name : "Shop " + name}
                  onClick={() =>
                    delta ? set(i) : buy(pieces[0], pieces[0].colors[0])
                  }
                >
                  <img
                    src={import.meta.env.BASE_URL + "runway" + (i + 1) + ".webp"}
                    alt=""
                    draggable={false}
                    loading="lazy"
                    onLoad={(e) => (e.currentTarget.dataset.ready = "true")}
                  />
                </button>
                {!delta &&
                  pieces.map((p, j) => (
                    <button
                      key={p.id}
                      className={"rw-pin pin" + j}
                      title={p.name}
                      aria-label={"Quick add " + p.name}
                      onClick={() => buy(p, p.colors[0])}
                    >
                      <Plus />
                    </button>
                  ))}
              </div>
            );
          })}
        </div>
        <div className="rw-nav">
          <button aria-label="Previous look" onClick={() => step(-1)}>
            <ArrowLeft />
          </button>
          <div className="rw-dots">
            {titles.map((t, i) => (
              <button
                aria-label={"Look " + (i + 1)}
                aria-pressed={i === active}
                title={t}
                key={t}
                onClick={() => set(i)}
              />
            ))}
          </div>
          <button aria-label="Next look" onClick={() => step(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
      <div className="rw-shop">
        <small>Runway &nbsp; / &nbsp; {String(active + 1).padStart(2, "0")} of {titles.length}</small>
        <div key={active} className="rw-list" aria-live="polite">
          <h3>{titles[active]}</h3>
          {pieces.map((p) => (
            <div key={p.id} className="rw-item">
              <Link to={"/product/" + p.id}>
                <Photo src={p.id + "-0"} alt="" />
                <span>
                  {p.name}
                  <br />
                  <strong>{money(p.price)}</strong>
                </span>
              </Link>
              <button
                aria-label={"Save " + p.name}
                aria-pressed={wish.includes(p.id)}
                onClick={() => toggle(p.id)}
              >
                <Heart fill={wish.includes(p.id) ? "currentColor" : "none"} />
              </button>
              <button
                aria-label={"Choose size for " + p.name}
                onClick={() => buy(p, p.colors[0])}
              >
                <Plus />
              </button>
            </div>
          ))}
        </div>
        <Link className="btn" to="/shop?edit=Runway">
          Shop the runway <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
