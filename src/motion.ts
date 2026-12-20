import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useLayoutEffect } from "react";
gsap.registerPlugin(ScrollTrigger);
export const reduced = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;
let scroll: Lenis | undefined;
export function useSmooth() {
  useLayoutEffect(() => {
    if (reduced() || !matchMedia("(pointer:fine)").matches) return;
    const lenis = (scroll = new Lenis({
      duration: 0.85,
      anchors: true,
      prevent: () => document.body.style.overflow === "hidden",
    }));
    const tick = (t: number) => lenis.raf(t * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      scroll = undefined;
    };
  }, []);
}
export function usePage(path: string) {
  useLayoutEffect(() => {
    scroll?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.from("main", { opacity: 0, duration: 0.32 });
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 97%", once: true },
          y: 32,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
        });
      });
      gsap.utils.toArray<HTMLElement>(".parallax").forEach((el) =>
        gsap.fromTo(
          el,
          { scale: 1.12, yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        ),
      );
    });
    return () => ctx.revert();
  }, [path]);
}
export function useCampaign(root: React.RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        fine: "(hover:hover) and (pointer:fine)",
      },
      (ctx) => {
        if (!ctx.conditions?.motion) return;
        const fine = ctx.conditions.fine;
        const scene = el.querySelector(".scene")!;
        const img = el.querySelector("img")!;
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(scene, { clipPath: "inset(0 0 45% 0)", duration: 1.35 }, 0)
          .from(img, { scale: fine ? 1.085 : 1.04, duration: 2.8 }, 0)
          .from(
            ".campaign-copy small",
            { opacity: 0, y: 12, duration: 0.65 },
            0.34,
          )
          .from("h1 b", { yPercent: 115, duration: 1, stagger: 0.105 }, 0.4)
          .from(
            [".campaign-copy p", ".hero-actions"],
            { opacity: 0, y: 16, stagger: 0.105, duration: 0.72 },
            0.78,
          );
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          })
          .to(scene, { yPercent: 12, scale: 1.05 }, 0)
          .to(".campaign-copy", { yPercent: -12, opacity: 0 }, 0)
          .to(".hero-scroll", { opacity: 0, duration: 0.12 }, 0);
        if (!fine) return;
        const events = new AbortController();
        function drift(node: HTMLElement, amount: number) {
          const x = gsap.quickTo(node, "x", {
            duration: 0.65,
            ease: "power3.out",
          });
          const y = gsap.quickTo(node, "y", {
            duration: 0.65,
            ease: "power3.out",
          });
          const target = node === img ? el : node;
          target.addEventListener(
            "pointermove",
            (e) => {
              const r = target.getBoundingClientRect();
              x(((e.clientX - r.left) / r.width - 0.5) * amount);
              y(((e.clientY - r.top) / r.height - 0.5) * amount * 0.55);
            },
            { signal: events.signal },
          );
          target.addEventListener(
            "pointerleave",
            () => {
              x(0);
              y(0);
            },
            { signal: events.signal },
          );
        }
        drift(img, 14);
        el.querySelectorAll<HTMLElement>(".hero-actions a").forEach((a) =>
          drift(a, 10),
        );
        return () => events.abort();
      },
      el,
    );
    return () => mm.revert();
  }, [root]);
}

