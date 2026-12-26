"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { useAnimate } from "motion/react";
import { Container } from "../garden/controls";

type Destination = { id: string; title: string };

function useNavigation(destinations: Destination[]) {
  const [active, setActive] = useState("inicio");
  const [compact, setCompact] = useState(false);
  const [pastSky, setPastSky] = useState(false);

  useEffect(() => {
    const titles = destinations.slice(1).map(({ id }) => document.getElementById(id)!);
    const visible = new Set<string>();
    let atTop = window.scrollY <= 1;

    function sync() {
      const selected = location.hash.slice(1);
      // En escritorio los tres títulos entran juntos en la vista.
      if (visible.has(selected) && (!atTop || document.documentElement.scrollHeight <= innerHeight)) {
        setActive(selected);
      } else {
        const first = titles.find((title) => visible.has(title.id));
        setActive(atTop ? "inicio" : first?.id ?? "inicio");
      }
    }

    function followHash() {
      document.getElementById(location.hash.slice(1))?.focus({ preventScroll: true });
      sync();
    }

    function onScroll() {
      setCompact(window.scrollY > 20);
      const nextTop = window.scrollY <= 1;
      if (atTop !== nextTop) {
        atTop = nextTop;
        sync();
      }
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= 0.99) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      }
      sync();
    }, { rootMargin: "-76px 0px 0px", threshold: 0.99 });
    titles.forEach((title) => observer.observe(title));
    const sky = document.querySelector("#inicio .sky-scene");
    const skyObserver = new IntersectionObserver(([entry]) => {
      setPastSky(!entry.isIntersecting);
    });
    if (sky) skyObserver.observe(sky);
    window.addEventListener("hashchange", followHash);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    followHash();
    return () => {
      observer.disconnect();
      skyObserver.disconnect();
      window.removeEventListener("hashchange", followHash);
      window.removeEventListener("scroll", onScroll);
    };
  }, [destinations]);

  return { active, compact, pastSky };
}

export function SiteHeader({ destinations, logo }: { destinations: Destination[]; logo: ReactNode }) {
  const { active, compact, pastSky } = useNavigation(destinations);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const [navigation, animate] = useAnimate<HTMLElement>();

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    function dismiss(event: Event) {
      if (event.target instanceof Node && !navigation.current.contains(event.target)
        && !toggle.current?.contains(event.target)) setOpen(false);
    }
    function onResize() {
      if (desktop.matches) {
        setOpen(false);
        if (document.activeElement === document.body) {
          navigation.current.querySelector<HTMLElement>("[aria-current]")?.focus();
        }
      }
    }
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animate(navigation.current, { opacity: [0, 1], y: [-8, 0] }, { duration: 0.18 });
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      desktop.removeEventListener("change", onResize);
    };
  }, [open, navigation, animate]);

  return (
    <header className={compact ? "site-header compact" : "site-header"}
      data-past-sky={pastSky}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}>
      <Container className="header-row">
        {logo}
        <button className="menu-toggle" type="button" ref={toggle} aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-controls="site-nav"
          onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav aria-label="Principal" id="site-nav" className={open ? "expanded" : ""} ref={navigation}>
          {destinations.map(({ id, title }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}>{title}</a>
          ))}
        </nav>
      </Container>
    </header>
  );
}
