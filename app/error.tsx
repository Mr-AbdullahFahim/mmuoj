"use client";

export default function Error({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <section className="wrap py-28 text-center">
      <h1 className="h2">This page didn’t load</h1>
      <p className="mt-4 text-ink/75">Something failed while showing it. Try loading it again.</p>
      <button type="button" onClick={() => retry()} className="btn btn-leaf mt-8">Try again</button>
    </section>
  );
}
