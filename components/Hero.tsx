"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { site } from "@/lib/site";
import { DownloadIcon, BikeIcon } from "./icons";

type Meal = "suhur" | "iftar";

const meals = {
  suhur: { label: "Suhur", title: "Suhur at your door before Fajr", text: "Order your pre-dawn meal and have it brought to you in time to eat before the fast begins." },
  iftar: { label: "Iftar", title: "Iftar in hand when the sun sets", text: "Order your meal for breaking the fast and have it brought to you in time for Maghrib." },
} as const;

const noop = () => () => {};
// Between 10:00 and 19:00 the next meal is Iftar.
const mealNow = (): Meal => { const h = new Date().getHours(); return h >= 10 && h < 19 ? "iftar" : "suhur"; };
const daysLeft = () => Math.ceil((Date.parse(site.season.startsOn) - Date.now()) / 86_400_000);

export function Hero({ photo }: { photo: string | null }) {
  const clockMeal = useSyncExternalStore(noop, mealNow, () => "suhur" as Meal);
  const [picked, setPicked] = useState<Meal | null>(null);
  const meal = picked ?? clockMeal;
  const days = useSyncExternalStore(noop, daysLeft, () => null);
  const iftar = meal === "iftar";

  return (
    <section className="relative isolate overflow-hidden text-white">
      <div className="sky-layer sky-suhur -z-10" />
      <div className="sky-layer sky-iftar -z-10" style={{ opacity: iftar ? 1 : 0 }} />

      <div className="wrap grid items-center gap-12 py-12 lg:grid-cols-[1.15fr_1fr] lg:py-20">
        <div>
          <div role="group" aria-label="Choose a meal" className="relative inline-grid grid-cols-2 rounded-full bg-white/12 p-1">
            {(Object.keys(meals) as Meal[]).map((key) => (
              <button key={key} type="button" aria-pressed={meal === key} onClick={() => setPicked(key)}
                className={`relative min-h-11 px-7 font-bold transition-colors ${meal === key ? "text-ink" : "text-white"}`}>
                {meal === key && <motion.span layoutId="meal-pill" className="absolute inset-0 rounded-full bg-white" />}
                <span className="relative">{meals[key].label}</span>
              </button>
            ))}
          </div>

          <div aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
            <motion.div key={meal} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.22 }}>
            <h1 className="mt-7 text-[clamp(2.75rem,7vw,5.25rem)] font-extrabold leading-[0.98]">{meals[meal].title}</h1>
            <p className="mt-6 max-w-lg text-lg text-white/90">{meals[meal].text}</p>
            </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/#download" className="btn btn-lamp nudge"><DownloadIcon /> Get the app</Link>
            <Link href="/#deliver" className="btn btn-line"><BikeIcon /> Deliver with us</Link>
          </div>

          <p className="mt-8 max-w-md border-t border-white/25 pt-5 text-white/90">
            Free delivery for University of Jaffna students, run by the Muslim Majlis.{" "}
            {days !== null && days > 0
              ? <>Ramadan {site.season.year} is {days} {days === 1 ? "day" : "days"} away, expected {site.season.startsLabel}.</>
              : <>Ramadan {site.season.year}.</>}
          </p>
        </div>

        <div className="arch relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden border-[10px] border-white/15">
          {photo ? (
            <Image src={photo} alt="A meal prepared for delivery" fill preload fetchPriority="high"
              sizes="(min-width: 1024px) 28rem, 90vw" className="object-cover" />
          ) : (
            <Scene iftar={iftar} />
          )}
        </div>
      </div>
    </section>
  );
}

function Scene({ iftar }: { iftar: boolean }) {
  const stars = [[60, 90], [120, 60], [330, 130], [290, 70], [80, 190], [210, 45], [350, 230], [40, 280]];
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" role="img"
      aria-label={iftar ? "Sunset behind the campus skyline" : "Crescent moon over the campus skyline before dawn"}>
      <rect width="400" height="500" fill={iftar ? "#e8894a" : "#16244f"} style={{ transition: "fill 0.9s" }} />
      <g fill="#fff" style={{ opacity: iftar ? 0 : 1, transition: "opacity 0.6s" }}>
        {stars.map(([x, y], i) => <circle key={i} className="star" style={{ animationDelay: `${i * 0.4}s` }} cx={x} cy={y} r="2.500" />)}
      </g>
      <circle className="orb" cx="200" cy="285" r="78" fill="#ffd27a" style={{ transform: iftar ? "none" : "translateY(190px)", opacity: iftar ? 1 : 0 }} />
      <path className="orb" d="M232 82a62 62 0 1 0 40 100 52 52 0 0 1-40-100Z" fill="#f6e7b0"
        style={{ transform: iftar ? "translate(60px,-40px) rotate(35deg)" : "none", opacity: iftar ? 0 : 1 }} />
      {/* skyline */}
      <path fill="#0a2b2a" d="M0 500V370h40v-22h14v-30l7-14 7 14v30h14v22h38v-20c0-34 30-40 40-62 10 22 40 28 40 62v20h50v-44h16v-26l8-16 8 16v26h16v44h30v-18h72v148Z" />
      {/* meal parcel */}
      <g transform="translate(142 392)">
        <g className="drift">
          {/* tiffin carrier */}
          <path d="M22 26V14C22-4 94-4 94 14v12" fill="none" stroke="#f6e7b0" strokeWidth="6" strokeLinecap="round" />
          {[22, 48, 74].map((y) => <rect key={y} x="18" y={y} width="80" height="23" rx="9" fill="#f2b544" />)}
          <path d="M22 22v68M94 22v68" stroke="#f6e7b0" strokeWidth="6" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}
