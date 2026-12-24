import Image, { type StaticImageData } from "next/image";
import angel from "./art/angel.webp";

export function AngelIllustration() {
  return <Image src={angel} alt="" sizes="(max-width: 719px) 144px, (max-width: 1280px) 30vw, 400px" loading="eager" />;
}

export function CloudFrame({ src, alt }: { src: StaticImageData; alt: string }) {
  return (
    <div className="cloud-frame">
      <Image src={src} alt={alt} sizes="(max-width: 719px) 260px, (max-width: 1280px) 30vw, 400px" loading="eager" />
    </div>
  );
}

export function StarDecoration({ className = "" }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 50 50" fill="var(--sun)">
      <path d="M22 5Q25-1 28 5L33 16 45 18Q51 19 46 24L37 32 39 44Q40 49 35 46L25 40 14 46Q9 49 10 43L12 31 4 23Q-1 18 5 17L17 16Z" stroke="#f7ad22" strokeWidth="2"/>
      <path d="M8 20L20 19 25 8" fill="none" stroke="#fff7cf" strokeWidth="3" strokeLinecap="round"/>
    </svg>
  );
}

export function CloudDivider() {
  return (
    <svg className="cloud-divider" aria-hidden="true" viewBox="0 0 1440 150" preserveAspectRatio="none">
      <path fill="currentColor" opacity=".5" d="M0 52Q45 8 100 74Q177 13 242 98Q342 56 420 112Q482 62 543 108Q620 61 681 114Q814 34 899 97Q980 39 1057 87Q1166 19 1243 91Q1290 28 1360 71Q1391 25 1440 33V150H0Z"/>
      <path fill="currentColor" d="M0 40Q65 11 109 89Q174 48 219 111Q251 93 290 113Q369 43 443 113Q502 87 536 125Q596 70 670 124Q740 80 807 114Q860 49 944 111Q981 79 1038 106Q1116 64 1160 112Q1221 53 1284 97Q1312 68 1343 82Q1370 4 1440 12V150H0Z"/>
    </svg>
  );
}
