import Image from 'next/image';
import { FaGithub } from 'react-icons/fa';
import { SectionLabel } from './Services';

function ProjectCard({ project }) {
  const mainLink = project.liveUrl || project.githubUrl;
  return (
    <article className="bg-white border border-cream-line rounded-[28px] p-3.5 flex flex-col">
      <div className="relative w-full aspect-[16/10] rounded-[18px] overflow-hidden bg-cream-deep">
        {project.thumbnail ? (
          <Image src={project.thumbnail} alt={project.title} fill sizes="(min-width: 768px) 520px, 100vw" className="object-cover object-top" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-2xl font-extrabold text-ink-muted px-6 text-center">{project.title}</div>
        )}
      </div>
      <div className="px-2.5 pt-5 pb-2 flex flex-col flex-1">
        <div className="flex justify-between items-start gap-3">
          <h3 className="text-[22px] leading-snug font-extrabold">{project.title}</h3>
          {mainLink && (
            <a
              href={mainLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title}`}
              className="shrink-0 w-11 h-11 rounded-full bg-ink text-brand flex items-center justify-center font-extrabold hover:bg-brand hover:text-ink transition-colors"
            >
              ↗
            </a>
          )}
        </div>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{project.description}</p>
        {project.techStack?.length > 0 && (
          <p className="mt-3 text-[13px] font-semibold">{project.techStack.join(' · ')}</p>
        )}
        <div className="mt-auto pt-4 flex gap-5 text-sm font-bold">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand-dark">Live site ↗</a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-brand-dark">
              <FaGithub className="w-4 h-4" /> Source
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects({ projects = [] }) {
  return (
    <section id="projects" className="max-w-[1100px] mx-auto px-5 sm:px-8 pt-24 sm:pt-28 scroll-mt-24">
      <SectionLabel>Portfolio</SectionLabel>
      <h2 className="mt-2 mb-8 text-4xl sm:text-[44px] font-extrabold tracking-tight">
        Selected <span className="text-brand">Projects</span>
      </h2>
      {projects.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => <ProjectCard key={p._id} project={p} />)}
        </div>
      ) : (
        <p className="text-ink-soft">Projects coming soon.</p>
      )}
    </section>
  );
}
