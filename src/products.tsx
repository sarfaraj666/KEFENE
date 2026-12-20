import { useRef, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { Heart, Plus, Minus, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";
import { collections, items, shades, sizes, money, useShop, type Product } from "./store";
export function Photo({
  src,
  alt = "",
  cls = "",
  eager = false,
}: {
  src: string;
  alt?: string;
  cls?: string;
  eager?: boolean;
}) {
  const [id, view] = src.split("-").map(Number);
  if (id >= 8 && items[id])
    return (
      <picture
        className={"rw-photo " + cls}
        data-ready="true"
        data-crop={view ? "full" : id % 2 ? "bottom" : "top"}
      >
        <img
          alt={alt}
          src={import.meta.env.BASE_URL + "runway" + (1 + Math.floor((id - 8) / 2)) + ".webp"}
          loading={eager ? "eager" : "lazy"}
          onLoad={(e) => (e.currentTarget.dataset.ready = "true")}
        />
      </picture>
    );
  return (
    <img
      className={cls}
      src={import.meta.env.BASE_URL + src + ".jpg"}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      onLoad={(e) => (e.currentTarget.dataset.ready = "true")}
      onError={(e) => {
        if (!e.currentTarget.src.endsWith("look1.jpg"))
          e.currentTarget.src = import.meta.env.BASE_URL + "look1.jpg";
      }}
    />
  );
}
function HeartButton({ id }: { id: number }) {
  const { wish, toggle } = useShop(),
    on = wish.includes(id);
  return (
    <motion.button
      whileTap={{ scale: 0.76 }}
      aria-label={on ? "Remove from wishlist" : "Save to wishlist"}
      aria-pressed={on}
      onClick={() => toggle(id)}
    >
      <Heart fill={on ? "currentColor" : "none"} />
    </motion.button>
  );
}
function Colors({
  p,
  c,
  set,
}: {
  p: Product;
  c: string;
  set: (s: string) => void;
}) {
  return (
    <div className="flex">
      {p.colors.map((x) => (
        <button
          className="shade"
          key={x}
          title={x}
          aria-label={x}
          aria-pressed={c === x}
          onClick={() => set(x)}
        >
          <i style={{ background: shades[x] }} />
        </button>
      ))}
    </div>
  );
}
function Card({ p, initial }: { p: Product; initial?: string }) {
  const [c, set] = useState(initial || p.colors[0]),
    { buy } = useShop();
  return (
    <article>
      <div className="tile">
        <Link to={"/product/" + p.id + "?color=" + c}>
          <Photo src={p.id + "-0"} alt={p.name} />
          <Photo src={p.id + "-1"} cls="back" />
        </Link>
        <span className="badge">
          {collections["New Arrivals"].includes(p.id) ? "New" : collections["Best Sellers"].includes(p.id) ? "Bestseller" : ""}
        </span>
        <HeartButton id={p.id} />
        <button className="quick" onClick={() => buy(p, c)}>
          <Plus /> Quick add
        </button>
      </div>
      <div className="row mt-4">
        <Colors {...{ p, c, set }} />
      </div>
      <Link to={"/product/" + p.id + "?color=" + c}>{p.name}</Link>
      <p>{money(p.price)}</p>
    </article>
  );
}
export function Grid({ list, color }: { list: Product[]; color?: string }) {
  return (
    <div className="products">
      {list.map((p) => (
        <Card key={p.id + (color || "")} p={p} initial={color} />
      ))}
    </div>
  );
}
export function Step({ qty, set }: { qty: number; set: (n: number) => void }) {
  return (
    <div className="step">
      <button
        aria-label="Decrease"
        disabled={qty === 1}
        onClick={() => set(qty - 1)}
      >
        <Minus />
      </button>
      {qty}
      <button aria-label="Increase" onClick={() => set(qty + 1)}>
        <Plus />
      </button>
    </div>
  );
}
function Guide() {
  return (
    <div>
      <p>Body measurements in centimetres</p>
      <table className="w-full my-6 text-left">
        <thead>
          <tr>
            <th>Size</th>
            <th>Chest</th>
            <th>Waist</th>
          </tr>
        </thead>
        <tbody>
          {sizes.map((x, i) => (
            <tr key={x}>
              <td>{x}</td>
              <td>
                {80 + i * 6}–{85 + i * 6}
              </td>
              <td>
                {62 + i * 6}–{67 + i * 6}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Between sizes? Choose the larger size for a relaxed fit.</p>
    </div>
  );
}
export function Options({
  p,
  initial,
  quick = false,
}: {
  p: Product;
  initial: string;
  quick?: boolean;
}) {
  const { add, open } = useShop(),
    [color, set] = useState(p.colors.includes(initial) ? initial : p.colors[0]),
    [size, pick] = useState(""),
    [qty, count] = useState(1),
    [error, warn] = useState(false);
  return (
    <div className="space-y-5">
      <h2>{p.name}</h2>
      <p>{money(p.price)}</p>
      {!quick && <p>{p.description}</p>}
      <div className="row">
        Colour · {color}
        <Colors p={p} c={color} set={set} />
      </div>
      {color !== p.colors[0] && <p>Photographed in {p.colors[0]}</p>}
      <div className="row">
        Select size
        {!quick && (
          <button className="underline" onClick={() => open("Size guide")}>
            Size guide
          </button>
        )}
      </div>
      <div className="flex gap-2">
        {p.sizes.map((x) => (
          <button
            key={x}
            className="size"
            aria-pressed={size === x}
            onClick={() => {
              pick(x);
              warn(false);
            }}
          >
            {x}
          </button>
        ))}
      </div>
      {error && <p role="alert">Please select a size.</p>}
      <div className="row">
        <Step qty={qty} set={count} />
        <HeartButton id={p.id} />
      </div>
      <button
        className="btn w-full"
        onClick={() =>
          size ? add({ id: p.id, color, size, qty }) : warn(true)
        }
      >
        Add to bag
      </button>
      {quick && (
        <details>
          <summary>Size guide</summary>
          <Guide />
        </details>
      )}
    </div>
  );
}
export { Guide };
export function Missing() {
  return (
    <div className="page">
      <h1>404 — Page unavailable</h1>
      <Link className="btn" to="/">
        Back home
      </Link>
    </div>
  );
}
export function Detail() {
  const { id } = useParams(),
    p = items[Number(id)],
    [params] = useSearchParams(),
    [side, set] = useState(0);
  const swipe = useRef<{ x: number; y: number; id: number } | null>(null);
  if (!p) return <Missing />;
  const related = items.filter((x) =>
    x.id !== p.id && x.gender === p.gender &&
    (x.id < 8 || x.id % 2 === 0 || x.id === p.id + 1),
  );
  if (related.length < 10) {
    // Keep a distinct tenth portrait when one studio photo is already open.
    related.push(items[p.gender === "Women" ? 3 : 0]);
  }
  return (
    <div className="page">
      <div className="split">
        <div>
          <div
            className="product-gallery"
            role="region"
            aria-label="Product photos. Swipe left or right to change photo."
            tabIndex={0}
            onDragStart={(e) => e.preventDefault()}
            onPointerDown={(e) => {
              if (!e.isPrimary || e.button !== 0) return;
              swipe.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerCancel={() => { swipe.current = null; }}
            onLostPointerCapture={() => { swipe.current = null; }}
            onPointerUp={(e) => {
              const start = swipe.current;
              swipe.current = null;
              if (!start || start.id !== e.pointerId) return;
              const dx = e.clientX - start.x;
              const dy = e.clientY - start.y;
              if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.5)
                set((value) => 1 - value);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                e.preventDefault();
                set((value) => 1 - value);
              }
            }}
          >
            <Photo eager src={id + "-" + side} alt={p.name + (side ? " — alternate view" : " — main view")} cls="detail" />
          </div>
          <div className="flex gap-3 mt-3">
            {(p.id >= 8 ? ["Piece", "Full look"] : ["Front", "Back"]).map(
              (x, i) => (
                <button
                  className="thumb"
                  aria-pressed={side === i}
                  key={x}
                  onClick={() => set(i)}
                >
                  <Photo src={id + "-" + i} alt={x} />
                </button>
              ),
            )}
          </div>
        </div>
        <div>
          <Options p={p} initial={params.get("color") || ""} />
          <details>
            <summary>Product details & care</summary>Designed for a{" "}
            {p.gender === "Men" ? "relaxed" : "softly tailored"} fit.{" "}
            {p.category === "Tops"
              ? "Cold hand wash and dry flat."
              : "Professional dry clean only."}
          </details>
          <details>
            <summary>Shipping & returns</summary>Complimentary shipping across
            India in 3–7 business days. Return unworn pieces within 14 days.
          </details>
        </div>
      </div>
      <section className="reveal">
        <h2>You may also like</h2>
        <Grid list={related} />
      </section>
    </div>
  );
}
export function Filters() {
  const navigate = useNavigate();
  const [q] = useSearchParams(),
    { open } = useShop();
  return (
    <>
      <form
        className="space-y-6"
        onSubmit={(e) => {
          e.preventDefault();
          const next = new URLSearchParams(q);
          new FormData(e.currentTarget).forEach((v, k) =>
            v ? next.set(k, String(v)) : next.delete(k),
          );
          navigate("/shop?" + next.toString());
          open("");
        }}
      >
        {Object.entries({
          Gender: ["Men", "Women"],
          Category: ["Tops", "Outerwear", "Dresses", "Trousers"],
          Size: sizes,
          Colour: Object.keys(shades),
        }).map(([k, v]) => (
          <label key={k}>
            {k}
            <select
              name={k}
              defaultValue={
                q.get(k) ||
                (k === "Gender" &&
                ["/men", "/women"].includes(location.pathname)
                  ? location.pathname[1].toUpperCase() +
                    location.pathname.slice(2)
                  : "")
              }
            >
              <option value="">All</option>
              {v.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        ))}
        <button className="btn w-full">Apply filters</button>
      </form>
      <Link className="underline" to="/shop" onClick={() => open("")}>
        Clear all
      </Link>
    </>
  );
}
export function Catalog({ title }: { title: string }) {
  const [q, update] = useSearchParams(),
    { wish, open } = useShop(),
    get = (k: string) => q.get(k) || "",
    w = title === "Wishlist",
    edit = get("edit");
  const list = items.filter(
    (p) =>
      (!w || wish.includes(p.id)) &&
      (!!get("Gender") ||
        !["Men", "Women"].includes(title) ||
        title === p.gender) &&
      (!get("Gender") || get("Gender") === p.gender) &&
      (!get("Category") || get("Category") === p.category) &&
      (!get("Size") || p.sizes.includes(get("Size"))) &&
      (!get("Colour") || p.colors.includes(get("Colour"))) &&
      (!edit ||
        (edit === "Runway"
          ? p.id >= 8
          : edit === "Essential Collection"
            ? p.category === "Tops"
            : Object.hasOwn(collections, edit) && collections[edit].includes(p.id))) &&
      [p.name, p.category, p.gender, ...p.colors]
        .join(" ")
        .toLowerCase()
        .includes(get("q").toLowerCase()),
  );
  list.sort((a, b) =>
    get("sort") === "Popular"
      ? b.popular - a.popular
      : get("sort") === "Low"
        ? a.price - b.price
        : get("sort") === "High"
          ? b.price - a.price
          : a.id - b.id,
  );
  return (
    <div className="page">
      <h1>
        {get("q")
          ? "Results for “" + get("q") + "”"
          : edit || get("Category") || get("Gender") || title}
      </h1>
      <div className="row mb-7">
        <span>{list.length} pieces</span>
        {!w && (
          <div className="flex items-center gap-4">
            {q.size > 0 && (
              <Link to="/shop" className="underline">
                Clear all
              </Link>
            )}
            <button onClick={() => open("Filters")}>
              <SlidersHorizontal /> Filters
            </button>
            <select
              aria-label="Sort"
              value={get("sort")}
              onChange={(e) => {
                q.set("sort", e.target.value);
                update(q);
              }}
            >
              <option value="">Newest</option>
              <option>Popular</option>
              <option value="Low">Price ↑</option>
              <option value="High">Price ↓</option>
            </select>
          </div>
        )}
      </div>
      {list.length ? (
        <Grid list={list} color={get("Colour")} />
      ) : (
        <>
          <p>
            {w ? "Your wishlist is empty." : "No pieces match your selection."}
          </p>
          <Link className="btn mt-6" to="/shop">
            Shop all
          </Link>
        </>
      )}
    </div>
  );
}
