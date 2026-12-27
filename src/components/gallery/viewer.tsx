"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import type { Photo } from "../../content/gallery";

export function Picture({ photo, eager = false }: { photo: Photo; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  return failed
    ? <span role="status">No se pudo cargar la foto</span>
    : <Image src={photo.src} width={760} height={333} unoptimized loading={eager ? "eager" : "lazy"} draggable={false}
        alt={photo.alt} onError={() => setFailed(true)} />;
}

export function Viewer({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  function move(step: number) {
    setIndex(current => Math.max(0, Math.min(photos.length - 1, current + step)));
  }

  return (
    <>
      <div className="album-grid">
        {photos.map((photo, position) => (
          <button key={photo.id} className="thumbnail"
            aria-label={`Ampliar foto ${position + 1} de ${photos.length}. ${photo.alt}`}
            onClick={event => {
              opener.current = event.currentTarget;
              setIndex(position);
              setOpen(true);
              dialog.current?.showModal();
            }}>
            <Picture photo={photo} eager={position === 0} />
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="photo-viewer" aria-label="Visor de fotos"
        onClose={() => {
          setOpen(false);
          opener.current?.focus({ preventScroll: true });
        }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
          if (event.key === "Tab") {
            event.preventDefault();
            const controls = Array.from(event.currentTarget.querySelectorAll("button"));
            const next = controls.indexOf(event.target as HTMLButtonElement) + (event.shiftKey ? -1 : 1);
            controls[(next + controls.length) % controls.length].focus();
          }
        }}>
        <button className="viewer-close" aria-label="Cerrar" onClick={() => dialog.current?.close()}>
          <X aria-hidden />
        </button>
        <div className="viewer-stage"
          onPointerDown={event => {
            if (!event.isPrimary) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            start.current = { x: event.clientX, y: event.clientY };
          }}
          onPointerCancel={() => { start.current = null; }}
          onPointerUp={event => {
            if (!start.current || !event.isPrimary) return;
            const dx = event.clientX - start.current.x;
            const dy = event.clientY - start.current.y;
            start.current = null;
            if (Math.abs(dx) > Math.max(44, Math.abs(dy))) move(dx < 0 ? 1 : -1);
          }}>
          {open && <motion.div key={index} initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }} transition={{ duration: 0.18 }}>
            <Picture photo={photos[index]} />
          </motion.div>}
        </div>
        <div className="viewer-controls">
          {photos.length > 1 && <button aria-label="Foto anterior" aria-disabled={index === 0}
            onClick={() => move(-1)}><ChevronLeft aria-hidden /></button>}
          <span role="status" aria-atomic="true">{index + 1} de {photos.length}</span>
          {photos.length > 1 && <button aria-label="Foto siguiente" aria-disabled={index === photos.length - 1}
            onClick={() => move(1)}><ChevronRight aria-hidden /></button>}
        </div>
      </dialog>
    </>
  );
}
