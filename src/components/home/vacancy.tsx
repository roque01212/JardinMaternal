"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { getEnrollment, whatsappLink } from "../../content/enrollment";
import { ArrowRight, Copy } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "../garden/controls";

const OpenVacancy = createContext<(trigger: HTMLButtonElement) => void>(() => {});

export function VacancyButton({ footer, children }: { footer?: boolean; children?: ReactNode }) {
  const open = useContext(OpenVacancy);
  if (footer) return (
    <button type="button" className="footer-query" aria-haspopup="dialog"
      onClick={event => open(event.currentTarget)}>{children}</button>
  );
  return (
    <Button className="vacancy" aria-haspopup="dialog"
      onClick={(event) => open(event.currentTarget)}>
      Consultar vacantes <ArrowRight aria-hidden="true" />
    </Button>
  );
}

export function VacancyDialog({ enrollment = false, children }: { enrollment?: boolean; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible) dialog.current?.showModal();
  }, [visible]);

  function open(button: HTMLButtonElement) {
    trigger.current = button;
    setVisible(true);
  }

  function reset() {
    setVisible(false);
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <OpenVacancy.Provider value={open}>
      {children}
      <dialog className="vacancy-dialog" ref={dialog} aria-labelledby="vacancy-title"
        aria-describedby="vacancy-note" onClose={reset}>
        {visible && <VacancyDraft enrollment={enrollment} close={() => dialog.current?.close()} />}
      </dialog>
    </OpenVacancy.Provider>
  );
}

function VacancyDraft({ enrollment, close }: { enrollment: boolean; close: () => void }) {
  const { message, contact } = getEnrollment();
  const field = useRef<HTMLTextAreaElement>(null);
  const [draft, setDraft] = useState(message);
  const [status, setStatus] = useState("");

  const href = whatsappLink(contact.whatsapp, draft);
  const configured = !!whatsappLink(contact.whatsapp, message);

  async function copy() {
    const input = field.current;
    if (!input || !draft.trim()) return;
    try {
      await navigator.clipboard.writeText(draft);
      if (input.value === draft) setStatus("Mensaje copiado");
    } catch {
      if (!input.isConnected || input.value !== draft) return;
      input.focus();
      input.select();
      setStatus("Copiá el texto con Ctrl+C o ⌘+C. En el celular, mantenelo pulsado y elegí Copiar.");
    }
  }

  return (
    <motion.div className="vacancy-draft" initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const last = event.currentTarget.querySelector<HTMLButtonElement>(".draft-actions button:last-child");
        if (event.shiftKey && event.target === field.current) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && event.target === last) {
          event.preventDefault();
          field.current?.focus();
        }
      }}>
      <h2 className="garden-heading" id="vacancy-title">Consultar vacantes</h2>
      <p id="vacancy-note">
        {configured
          ? "Podés editar el mensaje. Vos decidís si lo enviás desde WhatsApp."
          : "El número de WhatsApp está por confirmar. Por ahora podés editar y copiar el mensaje."}
        {" "}Evitá incluir datos de menores.
      </p>
      <label htmlFor="vacancy-message">Tu mensaje</label>
      <textarea id="vacancy-message" ref={field} rows={5} value={draft}
        onChange={(event) => {
          setDraft(event.target.value);
          setStatus("");
        }} />
      <p role="status">{status}</p>
      {!enrollment && <Link className="enrollment-link" href="/inscripciones" onClick={close}>
        Ver inscripciones y preguntas frecuentes
      </Link>}
      <div className="draft-actions">
        {configured && <Button disabled={!href} onClick={() => {
          if (href) window.open(href, "_blank", "noopener,noreferrer");
        }}>Continuar en WhatsApp</Button>}
        <Button variant={configured ? "secondary" : "primary"} disabled={!draft.trim()} onClick={copy}><Copy size={20} aria-hidden="true" /> Copiar mensaje</Button>
        <Button variant="secondary" onClick={close}>Cerrar</Button>
      </div>
    </motion.div>
  );
}
