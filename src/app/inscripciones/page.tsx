import { Plus } from "lucide-react";
import { Container, SectionHeading } from "../../components/garden/controls";
import { Location } from "../../components/home/footer";
import { Interior, PageIntro } from "../../components/home/interior";
import { VacancyButton } from "../../components/home/vacancy";
import { getEnrollment, statusLabels } from "../../content/enrollment";
import "./enrollment.css";

export const metadata = { title: "Inscripciones | Jardín Maternal Ángel de la Guarda" };

const steps = [
  {
    title: "Consultá por una sala",
    text: "Contanos qué sala y qué turno te interesan. No hace falta compartir datos personales.",
    art: <g transform="rotate(-8 70 55)">
      <path fill="#8edfd8" d="M54 38h53q14 0 14 14v18q0 14-14 14h-2l4 14-22-14H54Z"/>
      <path fill="white" d="M33 19h50q14 0 14 14v23q0 14-14 14H58L34 86l4-16h-5q-14 0-14-14V33q0-14 14-14Z"/>
      {[40,58,76].map(x => <circle key={x} cx={x} cy="45" r="4" fill="#064ba8" />)}
    </g>,
  },
  {
    title: "Conocé el jardín",
    text: "Coordiná una visita con la dirección para recorrer las salas y conversar sobre la adaptación.",
    art: <g>
      <path fill="#ffdb78" d="M30 50h80v44H30Z"/>
      <path fill="#ff9a8b" d="M16 54 70 12l54 42-9 7-45-35-45 35Z"/>
      <path fill="#82d9cf" d="M58 94V74a12 12 0 0 1 24 0v20Z"/>
      <path fill="white" d="M38 64h12v14H38Zm52 0h12v14H90Z"/>
      <circle cx="70" cy="45" r="6" fill="white"/>
      <path d="M19 94h102"/>
    </g>,
  },
  {
    title: "Confirmá la inscripción",
    text: "Cuando la dirección confirme la vacante, te indicará qué documentos presentar y cómo completar la inscripción.",
    art: <g transform="rotate(8 70 55)">
      <rect x="29" y="22" width="82" height="72" rx="12" fill="white"/>
      <path fill="#ffa89b" d="M29 44V34q0-12 12-12h58q12 0 12 12v10Z"/>
      <path d="M49 15v15m42-15v15" strokeWidth="6"/>
      <path d="m52 67 12 12 24-24" stroke="#007283" strokeWidth="8"/>
    </g>,
  },
];

export default function EnrollmentPage() {
  const { status, contact, questions } = getEnrollment();
  const entries = questions.filter(item => item.question.trim() && item.answer.trim());
  return (
    <Interior page="/inscripciones">
      <PageIntro title="Inscripciones" description="Conocé los pasos para pedir una vacante en el jardín."
        note={statusLabels[status] + " · Información de ejemplo"} />
      <Container className="enrollment">
        <section>
          <SectionHeading>Cómo inscribirse</SectionHeading>
          <ol className="enrollment-steps">
            {steps.map(({ title, text, art }, index) => (
              <li key={title}>
                <svg aria-hidden="true" viewBox="0 0 140 110" stroke="var(--blue)" strokeWidth="3.5"
                  strokeLinecap="round" strokeLinejoin="round" fill="none">
                  <path fill="currentColor" stroke="none" d="M6 64C0 23 44 0 81 6s62 34 52 66-54 39-84 32S8 83 6 64Z"/>
                  {art}
                </svg>
                <div>
                  <h3 className="garden-subtitle">{index + 1}. {title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <VacancyButton />
        </section>
        {entries.length > 0 && <section className="questions">
          <SectionHeading>Preguntas frecuentes</SectionHeading>
          {entries.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}<Plus aria-hidden /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>}
        <section className="enrollment-location">
          <SectionHeading>Dónde encontrarnos</SectionHeading>
          <Location contact={contact} />
        </section>
      </Container>
    </Interior>
  );
}
