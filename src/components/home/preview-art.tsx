import type { HomeContent } from "../../content/home";

const drawings = {
  nosotros: (
    <g transform="rotate(-8 75 55)">
      <path fill="#ffaaa2" d="M76 92C61 85 22 58 31 32Q43 7 73 31Q99 5 116 29C134 55 89 85 76 92Z"/>
      <path fill="white" d="M74 73C63 64 48 54 56 44Q63 37 74 47Q86 36 94 45Q102 58 74 73Z"/>
      <path fill="none" stroke="#fff4df" strokeWidth="5" d="M42 40Q42 31 51 30"/>
    </g>
  ),
  salas: (
    <g transform="rotate(4 75 55)">
      <rect x="32" y="53" width="41" height="38" rx="6" fill="#79d6d5"/>
      <rect x="75" y="55" width="41" height="38" rx="6" fill="var(--sun)"/>
      <path fill="#ffaaa2" d="M48 49Q44 48 47 44L70 14Q74 9 79 14L104 44Q108 49 102 49Z"/>
      <circle cx="53" cy="72" r="9" fill="#fff"/>
      <path stroke="#fff" d="M88 68L103 68M88 78L103 78"/>
    </g>
  ),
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
