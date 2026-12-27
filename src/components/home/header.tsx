"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useAnimate } from "motion/react";
import { Container } from "../garden/controls";
import { AngelIllustration } from "../garden/illustrations";

function GardenLogo({ category, name, href }: { category: string; name: string; href: string }) {
  return (
    <a className="garden-logo" href={href} aria-label={`${category} ${name}, inicio`}>
      <AngelIllustration />
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <path id="upper" d="M10 50a40 40 0 0 1 80 0" />
          <path id="lower" d="M3 50a47 47 0 0 0 94 0" />
        </defs>
        <text textAnchor="middle"><textPath href="#upper" startOffset="50%">{category}</textPath></text>
        <text textAnchor="middle"><textPath href="#lower" startOffset="50%">{name}</textPath></text>
      </svg>
    </a>
  );
}

type Destination = { id: string; title: string };

function useNavigation(destinations: Destination[], news: boolean) {
  const [active, setActive] = useState("inicio");
  const [compact, setCompact] = useState(false);
  const [pastSky, setPastSky] = useState(false);

  useEffect(() => {
    const titles = news ? [] : destinations.slice(1).map(({ id }) => document.getElementById(id)!);

    function sync() {
      if (news) return;
      const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const threshold = Math.max(120, innerHeight * 0.35);
      const current = atEnd ? titles.at(-1)
        : titles.findLast((title) => title.getBoundingClientRect().top <= threshold);
      setActive(current?.id ?? "inicio");
    }

    function followHash() {
      document.getElementById(location.hash.slice(1))?.focus({ preventScroll: true });
      sync();
    }

    function onScroll() {
      setCompact(window.scrollY > 20);
      sync();
    }

    window.addEventListener("resize", sync);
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
      window.removeEventListener("resize", sync);
      skyObserver.disconnect();
      window.removeEventListener("hashchange", followHash);
      window.removeEventListener("scroll", onScroll);
    };
  }, [destinations, news]);

  return { active, compact, pastSky };
}

type HeaderProps = { category: string; name: string; about: string; news?: boolean };

export function SiteHeader({ category, name, about, news = false }: HeaderProps) {
  const destinations = useMemo(() => [
    { id: "inicio", title: "Inicio" },
    { id: "nosotros", title: about },
    { id: "salas", title: "Salas" },
    { id: "galeria", title: "Galería" },
  ], [about]);
  const { active, compact, pastSky } = useNavigation(destinations, news);
  const prefix = news ? "/" : "";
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
      data-past-sky={pastSky || (news && compact)}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}>
      <Container className="header-row">
        <GardenLogo category={category} name={name} href={`${prefix}#inicio`} />
        <button className="menu-toggle" type="button" ref={toggle} aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-controls="site-nav"
          onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav aria-label="Principal" id="site-nav" className={open ? "expanded" : ""} ref={navigation}>
          {destinations.map(({ id, title }) => (
            <a key={id} href={`${prefix}#${id}`} aria-current={!news && active === id ? "location" : undefined}
              onClick={() => setOpen(false)}>{title}</a>
          ))}
          <Link href="/novedades" aria-current={news ? "page" : undefined}
            onClick={() => setOpen(false)}>Novedades</Link>
        </nav>
      </Container>
    </header>
  );
}
