import Image from 'next/image';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

const HERO_SKILLS = ['React.js', 'Node.js', 'MongoDB', 'Next.js'];
const PILL_STYLES = [
  'bg-ink text-white',
  'bg-brand text-ink',
  'bg-ink text-white',
  'bg-white text-ink border border-cream-line',
];

// "Won National Hackathon 2023 Top 5% of class" -> "National Hackathon 2023"
export function findHackathon(education = []) {
  for (const edu of education) {
    for (const ach of edu.achievements || []) {
      if (/hackathon/i.test(ach)) {
        const m = ach.match(/([A-Za-z ]*hackathon\s*\d{4})/i);
        return (m ? m[1] : ach).replace(/^\s*(won|winner(,| of)?)\s+/i, '').trim();
      }
    }
  }
  return null;
}

function SocialIcon({ href, label, children }) {
  return (
    <a
      href={href}
      target={href.startsWith('mailto:') ? undefined : '_blank'}
      rel="noopener noreferrer"
      aria-label={label}
      className="w-11 h-11 rounded-full bg-ink text-white flex items-center justify-center hover:bg-brand hover:text-ink transition-colors"
    >
      {children}
    </a>
  );
}

export default function Hero({ about, skills = [], education = [] }) {
  const name = about?.name || 'Rahul Kumar';
  const hackathon = findHackathon(education);

  const skillNames = skills.map((s) => s.name);
  const pills = HERO_SKILLS.filter((s) => skillNames.length === 0 || skillNames.includes(s));
  const heroPills = pills.length >= 3 ? pills : skillNames.slice(0, 4);

  const social = about?.social || {};

  return (
    <section id="home" className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 sm:pt-14 text-center">
      <div className="inline-flex items-center gap-2.5 py-2 pl-2 pr-4 rounded-full bg-white border border-cream-line text-sm font-semibold">
        <span className="w-7 h-7 rounded-full bg-ink text-brand flex items-center justify-center text-xs">✦</span>
        {hackathon ? 'Hackathon-winning ' : ''}{about?.title || 'Full Stack Developer'}
      </div>

      <h1 className="mt-6 text-5xl sm:text-6xl lg:text-[76px] leading-[1.05] font-extrabold tracking-tight">
        Hi, I'm <span className="text-brand">{name}</span>
      </h1>
      <p className="mt-4 text-lg sm:text-xl text-ink-soft">
        MERN stack developer based in {about?.location || 'India'}
      </p>

      <div className="mt-6 grid lg:grid-cols-[1fr_1.3fr_1fr] gap-8 lg:gap-6 items-end">
        {/* Left column */}
        <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start gap-7 lg:text-left lg:pb-20">
          <div>
            <p className="mb-3 text-sm font-semibold text-ink-soft">Find me on</p>
            <div className="flex gap-2.5">
              {social.github && <SocialIcon href={social.github} label="GitHub"><FaGithub className="w-[18px] h-[18px]" /></SocialIcon>}
              {social.linkedin && <SocialIcon href={social.linkedin} label="LinkedIn"><FaLinkedin className="w-[18px] h-[18px]" /></SocialIcon>}
              {social.leetcode && <SocialIcon href={social.leetcode} label="LeetCode"><SiLeetcode className="w-[18px] h-[18px]" /></SocialIcon>}
              {about?.email && <SocialIcon href={`mailto:${about.email}`} label="Email"><FaEnvelope className="w-[18px] h-[18px]" /></SocialIcon>}
            </div>
          </div>
          {hackathon && (
            <div className="bg-white border border-cream-line rounded-[20px] px-5 py-4 text-left">
              <p className="text-[28px] font-extrabold text-brand leading-tight">Winner</p>
              <p className="mt-0.5 text-sm text-ink-soft">{hackathon}</p>
            </div>
          )}
        </div>

        {/* Photo */}
        <div className="order-1 lg:order-2 relative flex justify-center items-end min-h-[400px] sm:min-h-[460px]">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] rounded-full bg-brand" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[370px] h-[185px] sm:w-[480px] sm:h-[240px] rounded-t-full border-2 border-b-0 border-dashed border-ink/25" />
          <div className="relative w-[270px] h-[360px] sm:w-[340px] sm:h-[440px] rounded-t-full overflow-hidden bg-cream-deep">
            {about?.avatar ? (
              <Image src={about.avatar} alt={name} fill priority sizes="340px" className="object-cover object-top" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-6xl font-extrabold text-ink-muted">
                {name.split(' ').map((n) => n[0]).join('')}
              </div>
            )}
          </div>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 bg-white p-2 rounded-full shadow-[0_10px_30px_rgba(28,25,23,0.12)]">
            <a href="#projects" className="inline-flex items-center min-h-[48px] px-5 sm:px-6 rounded-full bg-brand font-bold text-[15px] whitespace-nowrap hover:bg-ink hover:text-white transition-colors">
              View Projects →
            </a>
            {about?.resumeUrl ? (
              <a href={about.resumeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-[48px] px-5 sm:px-6 rounded-full font-bold text-[15px] whitespace-nowrap hover:bg-cream transition-colors">
                Résumé ↗
              </a>
            ) : (
              <a href="#contact" className="inline-flex items-center min-h-[48px] px-5 sm:px-6 rounded-full font-bold text-[15px] whitespace-nowrap hover:bg-cream transition-colors">
                Contact
              </a>
            )}
          </div>
        </div>

        {/* Right column */}
        <div className="order-3 flex flex-col items-center lg:items-end gap-6 lg:text-right lg:pb-20">
          <div className="relative w-[120px] h-[120px]">
            <svg viewBox="0 0 120 120" className="w-full h-full animate-spin-slow" role="img" aria-label="Open to work">
              <defs>
                <path id="hero-ring" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
              </defs>
              <circle cx="60" cy="60" r="60" fill="#1C1917" />
              <text fontSize="11" fontWeight="700" letterSpacing="3" fill="#FFFFFF">
                <textPath href="#hero-ring">OPEN TO WORK ✦ OPEN TO WORK ✦</textPath>
              </text>
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-2xl text-brand" aria-hidden="true">✦</span>
          </div>
          <p className="text-[17px] leading-relaxed font-semibold max-w-[240px]">
            <span className="text-3xl text-brand leading-none">“</span>I build fast, reliable web apps, from API to UI.
          </p>
          {heroPills.length > 0 && (
            <div className="flex flex-wrap justify-center lg:justify-end gap-2 max-w-[280px]">
              {heroPills.map((s, i) => (
                <span key={s} className={`px-3.5 py-2 rounded-full text-[13px] font-semibold ${PILL_STYLES[i % PILL_STYLES.length]}`}>
                  {s}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
