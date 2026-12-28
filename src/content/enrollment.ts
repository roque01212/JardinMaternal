export type EnrollmentStatus = "open" | "closed" | "pending";

export type Contact = {
  address?: string;
  hours?: string;
  whatsapp?: string;
  socials?: { name: string; url: string }[];
};

type Enrollment = {
  status: EnrollmentStatus;
  message: string;
  contact: Contact;
  questions: { question: string; answer: string }[];
};

export const statusLabels: Record<EnrollmentStatus, string> = {
  open: "Inscripciones abiertas",
  closed: "Inscripciones cerradas",
  pending: "Fechas de inscripción por confirmar",
};

export function getEnrollment(): Enrollment {
  return {
    status: "pending",
    message: "Hola, quisiera consultar por la disponibilidad de vacantes en el Jardín Maternal Ángel de la Guarda. ¡Muchas gracias!",
    // Completar solo con datos públicos confirmados por el jardín.
    contact: { whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER },
    questions: [
      { question: "¿Desde qué edad reciben niños?",
        answer: "Las salas van de 1 a 4 años. Consultá con la dirección qué sala corresponde según la edad al inicio del ciclo." },
      { question: "¿Qué horarios tiene el jardín?",
        answer: "Los horarios de cada sala están por confirmar. Contanos qué turno te interesa cuando consultes por una vacante." },
      { question: "¿Cómo es el período de adaptación?",
        answer: "La familia y la docente acuerdan cómo acompañar los primeros días. La idea es que cada chico pueda conocer el espacio a su ritmo." },
      { question: "¿Qué documentación necesito?",
        answer: "La dirección te indicará qué documentación presentar y cuándo acercarla. Para la primera consulta no hace falta enviar documentos." },
      { question: "¿Cómo puedo conocer el jardín?",
        answer: "Podés pedir una visita en tu mensaje. Coordiná el día y la hora con la dirección antes de acercarte." },
      { question: "¿Cómo consulto la disponibilidad de vacantes?",
        answer: "Elegí «Consultar vacantes» y agregá la sala y el turno que te interesan. La dirección te confirmará la disponibilidad." },
    ],
  };
}

export function whatsappLink(phone: string | undefined, message: string) {
  if (!phone || !/^[1-9]\d{7,14}$/.test(phone) || !message.trim()) return;
  return "https://wa.me/" + phone + "?text=" + encodeURIComponent(message.trim());
}

export function mapsLink(address?: string) {
  if (address?.trim()) return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address.trim());
}
