import { SectionLabel } from './Services';

function formatDate(date) {
  if (!date) return 'Present';
  return new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

// Hidden until there is at least one entry in the admin panel.
export default function Experience({ experiences = [] }) {
  if (!experiences.length) return null;

  return (
    <section id="experience" className="max-w-[1100px] mx-auto px-5 sm:px-8 pt-24 sm:pt-28 scroll-mt-24">
      <SectionLabel>Journey</SectionLabel>
      <h2 className="mt-2 mb-8 text-4xl sm:text-[44px] font-extrabold tracking-tight">
        Work <span className="text-brand">Experience</span>
      </h2>
      <ol className="flex flex-col gap-4">
        {experiences.map((exp) => (
          <li key={exp._id} className="bg-white border border-cream-line rounded-3xl p-6 sm:p-7">
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <h3 className="text-xl font-extrabold">{exp.role}</h3>
                <p className="mt-0.5 font-semibold text-brand-dark">
                  {exp.company}{exp.type ? <span className="text-ink-muted font-medium"> · {exp.type}</span> : null}
                </p>
              </div>
              <p className="text-sm text-ink-soft">
                {formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}
                {exp.location ? ` · ${exp.location}${exp.remote ? ' (Remote)' : ''}` : ''}
              </p>
            </div>
            {exp.description && <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{exp.description}</p>}
            {exp.points?.length > 0 && (
              <ul className="mt-3 space-y-1.5 list-disc pl-5 marker:text-brand text-[15px] text-ink-soft">
                {exp.points.map((pt, i) => <li key={i}>{pt}</li>)}
              </ul>
            )}
            {exp.techStack?.length > 0 && <p className="mt-4 text-[13px] font-semibold">{exp.techStack.join(' · ')}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}
