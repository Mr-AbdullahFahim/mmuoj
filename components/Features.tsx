"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { CheckIcon } from "./icons";
import { Reveal } from "./Motion";

const stages = [
  { name: "Confirmed", text: "Your order is in. You get a notification." },
  { name: "Prepared", text: "Your meal is packed and ready for pickup." },
  { name: "Out for delivery", text: "A delivery partner is on the way to you." },
];

const features = [
  ["Order Suhur and Iftar", "One menu for both meals, throughout Ramadan."],
  ["Delivery on time", "Meals arrive before Suhur ends and by Iftar."],
  ["Order notifications", "Know when your order is confirmed, prepared and on its way."],
  ["A side for partners", "Delivery partners manage their orders in the same app."],
];

export function Features() {
  const [stage, setStage] = useState(0);

  return (
    <section id="features" className="bg-white py-20 md:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-2">
        <div>
          <Reveal><h2 className="h2">Built around the fasting day</h2></Reveal>
          <dl className="mt-10 divide-y divide-ink/10">
            {features.map(([title, text]) => (
              <div key={title} className="group py-5 transition-[padding] duration-300 hover:pl-3">
                <dt className="font-display text-xl font-bold group-hover:text-leaf">{title}</dt>
                <dd className="mt-1 text-ink/75">{text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="self-center rounded-3xl bg-deep p-6 text-white sm:p-9">
          <h3 className="text-2xl font-bold">Follow your order</h3>
          <p className="mt-1 text-white/75">Try it: tap a stage to see what you’ll hear from us.</p>

          <div className="relative mt-10">
            <div className="absolute inset-x-[16.6%] top-5 h-1 rounded bg-white/15">
              <div className="h-full rounded bg-lamp transition-[width] duration-500" style={{ width: `${stage * 50}%` }} />
            </div>
            <div className="relative grid grid-cols-3">
              {stages.map((s, i) => (
                <motion.button whileTap={{ scale: 0.92 }} key={s.name} type="button" aria-pressed={stage === i} onClick={() => setStage(i)}
                  className="flex flex-col items-center gap-3 text-center text-sm font-semibold">
                  <span className={`grid h-11 w-11 place-items-center rounded-full border-2 transition-all duration-300 ${
                    i <= stage ? "border-lamp bg-lamp text-ink" : "border-white/30 bg-deep"} ${i === stage ? "scale-115" : ""}`}>
                    {i <= stage ? <CheckIcon /> : i + 1}
                  </span>
                  {s.name}
                </motion.button>
              ))}
            </div>
          </div>
          <div className="mt-8 overflow-hidden rounded-2xl bg-white/10 p-4" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={stage} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.2 }}>
                {stages[stage].text}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
