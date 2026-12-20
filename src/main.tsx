import { Runway } from "./Runway";
import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Link,
  NavLink,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  Search,
  ShoppingBag,
  Heart,
  ChevronDown,
  ArrowUpRight,
  X,
  ArrowRight,
  Sun,
  Moon,
} from "lucide-react";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { Provider, useShop, items } from "./store";
import { Home, Story, edits } from "./home";
import { Bag, Checkout } from "./bag";
import {
  Catalog,
  Detail,
  Missing,
  Guide,
  Filters,
  Options,
  Photo,
} from "./products";
import { useSmooth, usePage, reduced } from "./motion";
import "@fontsource-variable/dm-sans";
import "@fontsource/bodoni-moda/latin-400.css";
import "@fontsource/bodoni-moda/latin-400-italic.css";
import "./styles.css";
import "./navigation.css";
const nav = ["Home", "Shop", "Men", "Women", "Runway", "About"];
const url = (s: string) => (s === "Home" ? "/" : "/" + s.toLowerCase());
function ThemeToggle() {
  const [dark, setDark] = useState(
    document.documentElement.dataset.theme === "dark",
  );
  const next = dark ? "light" : "dark";
  const label = "Switch to " + next + " mode";
  return (
    <button
      className="theme-toggle"
      title={label}
      aria-label={label}
      onClick={() => {
        document.documentElement.dataset.theme = next;
        localStorage.setItem("cafin.theme", next);
        setDark(!dark);
      }}
    >
      {dark ? <Sun /> : <Moon />}
    </button>
  );
}
function Header() {
  const { open, wish, bag } = useShop(),
    [top, set] = useState(scrollY < 44),
    [mega, show] = useState(false),
    [bar, display] = useState(true),
    home = useLocation().pathname === "/";
  useEffect(() => {
    function check() {
      set(scrollY < 44);
      show(false);
    }
    window.addEventListener("scroll", check);
    return () => window.removeEventListener("scroll", check);
  }, []);
  return (
    <>
      <div className={"notice " + (bar ? "" : "closed")}>
        Complimentary shipping across India
        <button
          aria-label="Dismiss announcement"
          onClick={() => display(false)}
        >
          <X size={15} />
        </button>
      </div>
      <header
        className={home && top && !mega ? "transparent" : ""}
        onMouseLeave={() => show(false)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) show(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") show(false);
        }}
        onClick={() => show(false)}
      >
        <button
          className="mobile"
          aria-label="Menu"
          onClick={() => open("Menu")}
        >
          <span className="menu-bars" />
        </button>
        <nav aria-label="Main">
          {nav.map((x) => (
            <NavLink
              key={x}
              to={url(x)}
              onMouseEnter={() => show(x === "Shop")}
              onKeyDown={(e) => {
                if (x === "Shop" && e.key === "ArrowDown") {
                  e.preventDefault();
                  show(true);
                  requestAnimationFrame(() =>
                    document
                      .querySelector<HTMLAnchorElement>(".mega a")
                      ?.focus(),
                  );
                }
              }}
            >
              {x}
              {x === "Shop" && <ChevronDown size={13} />}
            </NavLink>
          ))}
        </nav>
        <Link className="logo" to="/">
          KEFENE
        </Link>
        <div className="tools">
          <ThemeToggle />
          <button aria-label="Search" onClick={() => open("Search")}>
            <Search />
          </button>
          <Link aria-label="Wishlist" to="/wishlist">
            <Heart />
            {wish.length > 0 && <sup>{wish.length}</sup>}
          </Link>
          <button aria-label="Bag" onClick={() => open("Shopping bag")}>
            <ShoppingBag />
            {bag.length > 0 && <sup>{bag.reduce((n, l) => n + l.qty, 0)}</sup>}
          </button>
        </div>
        <div className={"mega " + (mega ? "shown" : "")}>
          <div className="shop-index">
            <small>Shop Kefene</small>
            <Link to="/shop">All pieces</Link>
            <Link to="/shop?edit=Best+Sellers">Best sellers</Link>
            <Link to="/runway">
              Try the Look <ArrowUpRight size={17} />
            </Link>
          </div>
          {edits.map(([x, to, img]) => (
            <Link key={x} to={to}>
              <span>
                <Photo src={img} />
              </span>
              <strong>
                {x}
                <ArrowUpRight size={17} />
              </strong>
            </Link>
          ))}
        </div>
      </header>
    </>
  );
}
function Find() {
  const [s, set] = useState(""),
    go = useNavigate(),
    { open } = useShop();
  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          go("/shop?q=" + encodeURIComponent(s.trim()));
          open("");
        }}
      >
        <input
          aria-label="Search products"
          placeholder="Search pieces, colours…"
          value={s}
          onChange={(e) => set(e.target.value)}
        />
        <button className="btn w-full">See results</button>
      </form>
      {items
        .filter((p) =>
          [p.name, p.gender, p.category, ...p.colors]
            .join(" ")
            .toLowerCase()
            .includes(s.trim().toLowerCase()),
        )
        .map((p) => (
          <Link
            className="line"
            key={p.id}
            onClick={() => open("")}
            to={"/product/" + p.id}
          >
            <Photo src={p.id + "-0"} />
            {p.name}
          </Link>
        ))}
    </>
  );
}
function Drawer() {
  const { panel, open, quick, variant } = useShop(),
    ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    document.body.style.overflow = "hidden";
    const tween = gsap.from(d, {
      xPercent: panel === "Menu" ? -100 : 100,
      duration: reduced() ? 0 : 0.38,
      ease: "power3.out",
    });
    return () => {
      tween.kill();
      d.close();
      document.body.style.overflow = "";
    };
  }, []);
  function close() {
    gsap.to(ref.current, {
      xPercent: panel === "Menu" ? -100 : 100,
      duration: reduced() ? 0 : 0.24,
      onComplete: () => open(""),
    });
  }
  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      aria-label={panel}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.clientX < e.currentTarget.getBoundingClientRect().left) close();
      }}
    >
      <div className="row mb-8">
        {panel === "Menu" ? (
          <Link className="logo" to="/" onClick={() => open("")}>
            KEFENE
          </Link>
        ) : (
          <h3>{panel}</h3>
        )}
        <button aria-label="Close" onClick={close}>
          <X />
        </button>
      </div>
      {panel === "Menu" ? (
        <div className="menu-body">
          <div className="menu-feature">
            <Link to="/shop?edit=New+Arrivals" onClick={() => open("")}>
              <Photo src="look1" eager />
              <span>
                New Arrivals <ArrowUpRight size={18} />
              </span>
            </Link>
            <Link to="/runway" onClick={() => open("")}>
              <Photo src="look0" eager />
              <span>
                Runway <ArrowUpRight size={18} />
              </span>
            </Link>
          </div>
          {nav.map((x, i) => (
            <NavLink
              key={x}
              className="menuLink"
              style={{ animationDelay: i * 35 + "ms" }}
              to={url(x)}
              onClick={() => open("")}
            >
              {x}
              <ArrowUpRight size={21} />
            </NavLink>
          ))}
          <div className="menu-bottom">
            {["Wishlist", "Cart", "Contact"].map((x) => (
              <NavLink key={x} to={url(x)} onClick={() => open("")}>
                {x}
              </NavLink>
            ))}
          </div>
        </div>
      ) : panel === "Search" ? (
        <Find />
      ) : panel === "Filters" ? (
        <Filters />
      ) : panel === "Quick add" ? (
        <>
          <Photo src={quick.id + "-0"} cls="mini" />
          <Options p={quick} initial={variant} quick />
        </>
      ) : panel === "Size guide" ? (
        <Guide />
      ) : (
        <Bag drawer />
      )}
    </dialog>
  );
}
function Form({ contact = false }) {
  const [done, set] = useState(false);
  return done ? (
    <p role="status">
      {contact
        ? "Thank you. Your demo message was validated locally."
        : "Thank you for joining the Kefene list. (Demo only)"}
    </p>
  ) : (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        set(true);
      }}
    >
      {contact && (
        <input
          required
          pattern={".*\\S.*"}
          aria-label="Name"
          placeholder="Your name"
        />
      )}
      <input
        type="email"
        required
        pattern=".+@.+[.].+"
        aria-label="Email"
        placeholder="Email address"
      />
      {contact && (
        <textarea required aria-label="Message" placeholder="Your message" />
      )}
      <button>
        {contact ? "Submit demo message" : "Subscribe"} <ArrowRight />
      </button>
    </form>
  );
}
function Footer() {
  return (
    <footer className="pad">
      <div>
        <Link to="/" className="logo">
          KEFENE
        </Link>
        <p>Contemporary clothing for everyday rituals.</p>
        <p>© 2026 Kefene</p>
      </div>
      <div>
        <small>Shop</small>
        {nav.slice(1, 4).map((x) => (
          <Link key={x} to={url(x)}>
            {x}
          </Link>
        ))}
      </div>
      <div>
        <small>Client care</small>
        <Link to="/contact">Contact & returns</Link>
        <Link to="/about">About</Link>
        <a href="https://www.instagram.com/">Instagram</a>
        <a href="https://www.pinterest.com/">Pinterest</a>
      </div>
      <div>
        <small>Newsletter</small>
        <p>Collection previews and notes from the studio.</p>
        <Form />
      </div>
    </footer>
  );
}
function App() {
  const { panel, open } = useShop(),
    location = useLocation(),
    path = location.pathname;
  useSmooth();
  usePage(path);
  useEffect(() => {
    open("");
  }, [location.key]);
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main key={path}>
        <Routes>
          <Route path="/runway" element={<Runway />} />
          <Route path="/" element={<Home />} />
          {["Shop", "Men", "Women", "Wishlist"].map((x) => (
            <Route
              key={x}
              path={url(x)}
              element={<Catalog title={x === "Shop" ? "All pieces" : x} />}
            />
          ))}
          <Route
            path="/product/:id"
            element={<Detail key={location.search} />}
          />
          <Route
            path="/cart"
            element={
              <div className="page narrow">
                <h1>Shopping bag</h1>
                <Bag />
              </div>
            }
          />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/about" element={<Story />} />
          <Route
            path="/contact"
            element={
              <div className="page narrow">
                <h1>Contact Kefene</h1>
                <p>
                  For sizing, shipping or returns, include your question below.
                  This demo does not send messages.
                </p>
                <Form contact />
                <details>
                  <summary>Shipping & returns</summary>Delivery across India
                  takes 3–7 business days. Return unworn pieces within 14 days
                  with tags attached.
                </details>
              </div>
            }
          />
          <Route path="*" element={<Missing />} />
        </Routes>
      </main>
      <Footer />
      {panel && <Drawer key={panel} />}
      <div className="loader logo">KEFENE</div>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Provider>
      <App />
    </Provider>
  </BrowserRouter>,
);
