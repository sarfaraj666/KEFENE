import { Runway } from "./Runway";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Photo, Grid } from "./products";
import { collections, items } from "./store";
import { useCampaign } from "./motion";
import "./hero.css";
export const edits = [
  ["New Arrivals", "/shop?edit=New+Arrivals", "6-0"],
  ["Essential Collection", "/shop?edit=Essential+Collection", "4-0"],
  ["Men’s Collection", "/men", "menswear"],
  ["Women’s Collection", "/women", "womenswear"],
];
const gallery = [
  ...edits,
  ["Best Sellers", "/shop?edit=Best+Sellers", "0-0"],
  ["Runway", "/runway", "8-1"],
  ["Tops", "/shop?Category=Tops", "1-0"],
  ["Trousers", "/shop?Category=Trousers", "23-1"],
  ["Workwear", "/shop?edit=Workwear", "3-0"],
  ["Off Duty", "/shop?edit=Off+Duty", "7-0"],
];
function Hero() {
  const root = useRef<HTMLDivElement>(null);
  useCampaign(root);
  return (
    <div className="hero" ref={root}>
      <div className="scene">
        <div className="portrait">
          <Photo
            eager
            src="look1"
            alt="A model in a sculpted chocolate wool blazer in afternoon sunlight"
          />
        </div>
      </div>
      <div className="campaign-copy">
        <small>Autumn / Winter 2026</small>
        <h1>
          <span>
            <b>Beyond</b>
          </span>{" "}
          <span>
            <b>
              <em>the</em>
            </b>{" "}
            <b>Ordinary.</b>
          </span>
        </h1>
        <p>
          Redefining everyday elegance through modern silhouettes and timeless
          essentials.
        </p>
        <div className="hero-actions">
          <Link to="/shop">
            Explore collection <ArrowUpRight />
          </Link>
          <Link to="/about">
            Discover Kefene <ArrowRight />
          </Link>
        </div>
      </div>
      <a href="#runway" className="hero-scroll">
        Scroll <i />
      </a>
    </div>
  );
}
function Showcase({ best = false }) {
  const title = best ? "Best Sellers" : "New Arrivals";
  return (
    <section className="reveal pad">
      <div className="row">
        <h2>{title}</h2>
        <Link to={"/shop?edit=" + title}>
          View all <ArrowRight />
        </Link>
      </div>
      <Grid
        list={collections[title].map((id) => items[id])}
      />
    </section>
  );
}
export function Story() {
  return (
    <section className="split pad reveal">
      <div className="crop">
        <Photo src="0-1" cls="parallax" alt="Detail of the blazer cut" />
      </div>
      <div>
        <small>About Kefene</small>
        <h2>Considered from every angle.</h2>
        <p>
          At Kefene, we start with how a garment moves. A shoulder that sits just
          so, a sleeve with space to fold, a hem that follows your stride. We
          design pieces to live together, season after season.
        </p>
        <Link to="/shop" className="btn mt-8">
          Explore collection <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
export function Home() {
  return (
    <>
      <Hero />
      <Runway />
      <section className="pad reveal" id="collections">
        <h2>Collections</h2>
        <div className="edits">
          {gallery.map(([x, to, img]) => (
            <Link key={x} to={to}>
              <Photo src={img} />
              <span>
                {x}
                <ArrowUpRight />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <Showcase />
      <Story />
      <Showcase best />
      <div className="campaign">
        <Photo src="look0" />
        <div>
          <small>Kefene Menswear</small>
          <h2>Coastal Rhythm</h2>
          <Link to="/men">
            Shop men <ArrowRight />
          </Link>
        </div>
      </div>
    </>
  );
}
