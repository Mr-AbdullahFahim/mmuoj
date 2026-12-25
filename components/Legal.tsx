import Link from "next/link";

export function Legal({ title, dates, sections }: { title: string; dates: string; sections: [string, string][] }) {
  return (
    <article className="wrap max-w-2xl! py-16">
      <Link href="/" className="underline-grow font-semibold text-leaf">Back to home</Link>
      <h1 className="h2 mt-6">{title}</h1>
      <p className="mt-2 text-ink/60">{dates}</p>
      {sections.map(([heading, text]) => (
        <section key={heading} className="mt-9">
          <h2 className="text-xl font-bold">{heading}</h2>
          <p className="mt-2 leading-relaxed text-ink/80">{text}</p>
        </section>
      ))}
    </article>
  );
}
