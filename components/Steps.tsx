import { Reveal } from "./Motion";

const steps = [
  { title: "Download majlisGo", text: "Install the app from this page and create your student account." },
  { title: "Browse the menu", text: "See the Suhur and Iftar meals available for the day." },
  { title: "Place your order", text: "Pick your meals, add delivery details and confirm." },
  { title: "Receive your food", text: "Follow the delivery and collect your meal on time." },
];

export function Steps() {
  return (
    <section id="order" className="wrap py-20 md:py-28">
      <h2 className="h2 max-w-xl">Four steps from hungry to fed</h2>
      <ol className="mt-12 grid gap-x-8 md:grid-cols-4">
        {steps.map((s, i) => (
          <Reveal as="li" delay={i * 0.12} key={s.title} className="group relative border-l-2 border-leaf/25 pb-10 pl-8 last:pb-0 md:border-l-0 md:border-t-2 md:pb-0 md:pl-0 md:pt-8">
            <span className="arch absolute -left-[1.15rem] top-0 grid h-11 w-9 place-items-center bg-leaf font-display font-bold text-white transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-lamp group-hover:text-ink md:-top-7 md:left-0">
              {i + 1}
            </span>
            <h3 className="text-xl font-bold md:mt-2">{s.title}</h3>
            <p className="mt-2 text-ink/75">{s.text}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
