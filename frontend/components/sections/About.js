import Image from 'next/image';
import { SectionLabel } from './Services';
import { findHackathon } from './Hero';

export default function About({ about, education = [] }) {
  const name = about?.name || 'Rahul Kumar';
  const degree = education.find((e) => /b\.?\s?tech|bachelor|degree/i.test(e.degree || '')) || education[0];
  const hackathon = findHackathon(education);
  const hackYear = hackathon?.match(/\d{4}/)?.[0];

  const stats = [
    degree?.grade && {
      value: degree.grade.replace(/\s*cgpa/i, ''),
      label: `${/cgpa/i.test(degree.grade) ? 'CGPA, ' : ''}${[degree.degree, degree.field].filter(Boolean).join(' ')}`,
    },
    hackathon && { value: hackYear || 'Winner', label: hackYear ? `${hackathon.replace(/\s*\d{4}/, '')} win` : hackathon },
    { value: 'MERN', label: 'Main stack' },
  ].filter(Boolean);

  return (
    <section id="about" className="bg-ink text-white mt-24 sm:mt-28 scroll-mt-24">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8 py-20 grid md:grid-cols-[0.8fr_1.2fr] gap-14 items-center">
        <div className="relative flex justify-center items-end min-h-[380px]">
          <div className="absolute bottom-0 w-[300px] h-[300px] sm:w-[320px] sm:h-[320px] rounded-full bg-brand" />
          <div className="relative w-[250px] h-[340px] sm:w-[270px] sm:h-[360px] rounded-t-full overflow-hidden bg-[#3A3532]">
            {about?.avatar ? (
              <Image src={about.avatar} alt={name} fill sizes="270px" className="object-cover object-top" />
            ) : null}
          </div>
          <span className="absolute left-2 bottom-16 px-3.5 py-2 rounded-full bg-white text-ink text-[13px] font-bold -rotate-6">MERN Developer</span>
          {hackathon && (
            <span className="absolute right-2 bottom-32 px-3.5 py-2 rounded-full bg-brand text-ink text-[13px] font-bold rotate-[5deg]">Hackathon Winner</span>
          )}
        </div>

        <div>
          <SectionLabel dark>About me</SectionLabel>
          <h2 className="mt-2 text-4xl sm:text-[44px] font-extrabold tracking-tight">
            Who is <span className="text-brand">{name}?</span>
          </h2>
          <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-stone-300">
            {about?.bio && <p>{about.bio}</p>}
            {about?.bio2 && <p>{about.bio2}</p>}
          </div>

          <dl className="grid grid-cols-3 gap-4 mt-7 pt-6 border-t border-ink-line">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-[28px] font-extrabold text-brand leading-tight">{s.value}</dd>
                <dd className="mt-0.5 text-[13px] text-stone-400">{s.label}</dd>
              </div>
            ))}
          </dl>

          {about?.resumeUrl && (
            <a href={about.resumeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center mt-7 min-h-[48px] px-6 rounded-full bg-brand text-ink font-bold text-[15px] hover:bg-white transition-colors">
              Download Résumé ↓
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
