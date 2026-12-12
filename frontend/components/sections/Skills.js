// Moving strip of every skill from the admin panel (Skills).
export default function Skills({ skills = [] }) {
  const names = skills.map((s) => s.name);
  if (names.length === 0) return null;

  const Group = ({ hidden }) => (
    <div className="flex items-center shrink-0" aria-hidden={hidden || undefined}>
      {names.map((name, i) => (
        <span key={`${name}-${i}`} className="flex items-center">
          <span className="px-6">{name}</span>
          <span className="text-brand">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <section
      id="skills"
      aria-label="Skills"
      className="marquee mt-10 -mx-5 bg-ink text-white py-5 sm:py-6 overflow-hidden whitespace-nowrap -rotate-[1.2deg] text-2xl sm:text-[30px] font-bold"
    >
      <div className="flex w-max animate-marquee">
        <Group />
        <Group hidden />
      </div>
    </section>
  );
}
