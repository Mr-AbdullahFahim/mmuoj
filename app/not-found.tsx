import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="sky-suhur grid min-h-[75vh] place-items-center px-5 py-20 text-center text-white">
      <div>
        <p className="group flex items-center justify-center gap-1 font-display text-[clamp(6rem,24vw,13rem)] font-extrabold leading-none" aria-label="404">
          <span aria-hidden="true">4</span>
          <svg viewBox="0 0 100 100" className="drift h-[0.8em] w-[0.8em]" aria-hidden="true">
            <path d="M62 6a45 45 0 1 0 30 72A38 38 0 0 1 62 6Z" fill="#f2b544" />
          </svg>
          <span aria-hidden="true">4</span>
        </p>
        <h1 className="mt-4 text-3xl font-bold sm:text-4xl">This page isn’t on tonight’s delivery route</h1>
        <p className="mx-auto mt-3 max-w-md text-white/85">The link may be old or mistyped. Head home, or go straight to the app.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-lamp">Back to home</Link>
          <Link href="/#download" className="btn btn-line">Get the app</Link>
        </div>
      </div>
    </section>
  );
}
