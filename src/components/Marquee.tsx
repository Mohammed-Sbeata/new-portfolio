const words = [
  "React",
  "Next.js",
  "TypeScript",
  "Flutter",
  "Node.js",
  "PHP",
  "MongoDB",
  "REST APIs",
  "E-commerce",
  "Health Tech",
];

export function Marquee() {
  const loop = [...words, ...words];

  return (
    <div className="overflow-hidden border-y border-paper/10 bg-ink py-4 text-paper">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap px-4">
        {loop.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="font-display text-2xl font-semibold tracking-tight text-paper/85"
          >
            {word}
            <span className="ml-10 text-signal-bright">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
