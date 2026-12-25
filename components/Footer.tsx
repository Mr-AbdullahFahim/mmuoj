import { cacheLife } from "next/cache";
import Link from "next/link";
import { nav, site } from "@/lib/site";
import { CopyEmail } from "./CopyEmail";
import { Logo } from "./Logo";

async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer({ logo }: { logo: string | null }) {
  return (
    <footer className="bg-night pb-8 pt-16 text-white">
      <div className="wrap grid gap-10 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Logo src={logo} />
          <p className="mt-4 max-w-sm text-white/75">An initiative by the {site.org} to share Suhur and Iftar meals with students during Ramadan.</p>
          <div className="mt-5 flex gap-6 font-semibold">
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="underline-grow">Facebook</a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="underline-grow">Instagram</a>
          </div>
        </div>
        <nav aria-label="Footer" className="flex flex-col items-start gap-3 text-white/85">
          {nav.map((item) => <Link key={item.id} href={`/#${item.id}`} className="underline-grow">{item.label}</Link>)}
        </nav>
        <div className="space-y-5">
          <CopyEmail />
          <address className="not-italic text-white/75">{site.address.map((line) => <span key={line} className="block">{line}</span>)}</address>
        </div>
      </div>
      <div className="wrap mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-white/70 sm:flex-row sm:justify-between">
        <p>© <Year /> {site.org}</p>
        <div className="flex gap-6">
          <Link href="/privacy" className="underline-grow">Privacy policy</Link>
          <Link href="/terms" className="underline-grow">Terms of service</Link>
        </div>
      </div>
    </footer>
  );
}
