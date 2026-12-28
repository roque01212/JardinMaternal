import { Clock, MapPin, MessageCircle } from "lucide-react";
import { getEnrollment, mapsLink, whatsappLink, type Contact } from "../../content/enrollment";
import { getHomeContent } from "../../content/home";
import { Container } from "../garden/controls";
import { AngelIllustration } from "../garden/illustrations";
import { VacancyButton } from "./vacancy";
import "./footer.css";

export function Location({ contact }: { contact: Contact }) {
  const map = mapsLink(contact.address);
  return (
    <div className="garden-location">
      <p><MapPin aria-hidden />{contact.address?.trim() || "Dirección por confirmar"}</p>
      <p><Clock aria-hidden />{contact.hours?.trim() || "Horarios por confirmar"}</p>
      {map && <a href={map} target="_blank" rel="noreferrer">Cómo llegar con Google Maps</a>}
    </div>
  );
}

export function SiteFooter() {
  const { category, name, tagline } = getHomeContent();
  const { contact, message } = getEnrollment();
  const whatsapp = whatsappLink(contact.whatsapp, message);
  return (
    <footer className="site-footer">
      <svg className="hills" viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#d7f2ae" d="M0 45Q110 -5 300 59T730 53T1200 45V100H0Z" />
        <path fill="#a7e3bb" d="M0 74Q150 110 350 62T790 66T1200 34V100H0Z" />
      </svg>
      <Container className="footer-columns">
        <div className="footer-brand">
          <AngelIllustration />
          <div><p>{category}</p><p className="garden-subtitle">{name}</p></div>
          <p>{tagline}</p>
        </div>
        <div>
          <h2 className="garden-subtitle">Contacto</h2>
          <Location contact={contact} />
          {whatsapp ? (
            <a href={whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle aria-hidden /> Consultar por WhatsApp
            </a>
          ) : (
            <VacancyButton footer><MessageCircle aria-hidden />Consultar vacantes</VacancyButton>
          )}
          {contact.socials?.filter(item => item.name.trim() && item.url.startsWith("https://") && URL.canParse(item.url))
            .map(item => <a key={item.url} href={item.url} target="_blank" rel="noreferrer">{item.name}</a>)}
        </div>
      </Container>
    </footer>
  );
}
