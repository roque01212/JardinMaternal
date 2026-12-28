"use client";

import { useEffect, useRef, useState } from "react";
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

const pages = [
  { href: "/salas", title: "Salas" },
  { href: "/galeria", title: "Galería" },
  { href: "/novedades", title: "Novedades" },
  { href: "/inscripciones", title: "Inscripciones" },
] as const;

function useNavigation() {
  const [compact, setCompact] = useState(false);
  const [pastSky, setPastSky] = useState(false);

  useEffect(() => {
    function followHash() {
      document.getElementById(location.hash.slice(1))?.focus({ preventScroll: true });
    }

    function onScroll() {
      setCompact(window.scrollY > 20);
    }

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
      skyObserver.disconnect();
      window.removeEventListener("hashchange", followHash);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return { compact, pastSky };
}

type HeaderProps = { category: string; name: string; page?: (typeof pages)[number]["href"] };

export function SiteHeader({ category, name, page }: HeaderProps) {
  const { compact, pastSky } = useNavigation();
  const homeHref = page ? "/" : "#inicio";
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
          (navigation.current.querySelector<HTMLElement>("[aria-current]") ?? navigation.current.querySelector("a"))?.focus();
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
      data-past-sky={pastSky || (!!page && compact)}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}>
      <Container className="header-row">
        <GardenLogo category={category} name={name} href={homeHref} />
        <button className="menu-toggle" type="button" ref={toggle} aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-controls="site-nav"
          onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav aria-label="Principal" id="site-nav" className={open ? "expanded" : ""} ref={navigation}>
          <a href={homeHref} aria-current={page ? undefined : "page"}
            onClick={() => setOpen(false)}>Inicio</a>
          {pages.map(({ href, title }) => (
            <Link key={href} href={href} aria-current={page === href ? "page" : undefined}
              onClick={() => setOpen(false)}>{title}</Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
