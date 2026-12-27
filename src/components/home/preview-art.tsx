import type { HomeContent } from "../../content/home";

const drawings = {
  galeria: (
    <g transform="rotate(-8 75 55)">
      <rect x="34" y="23" width="86" height="68" rx="6" fill="var(--sun)" transform="rotate(21 77 57)"/>
      <rect x="28" y="19" width="86" height="72" rx="5" fill="white"/>
      <path fill="#bceaff" d="M37 28H105V75H37Z"/>
      <circle cx="85" cy="42" r="8" fill="var(--sun)" stroke="none"/>
      <path fill="#79d6d5" d="M37 64L56 44L81 75H37Z"/>
      <path fill="#42b4c9" d="M64 75L91 53L105 65V75Z"/>
    </g>
  ),
};

export function PreviewArt({ id }: { id: HomeContent["previews"][number]["id"] }) {
  return (
    <svg viewBox="0 0 150 108" fill="none" stroke="var(--blue)" strokeWidth="3.5"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path fill="var(--sky)" stroke="none" d="M13 47C19 18 63 -3 104 12S153 72 113 91S1 100 13 47Z"/>
      {drawings[id]}
      <path stroke="#f7ad22" d="M12 34L19 37M22 22L26 28M130 70L138 67M130 79L135 82"/>
    </svg>
  );
}
