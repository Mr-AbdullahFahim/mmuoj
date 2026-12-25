import type { Metadata } from "next";
import { Deliver } from "@/components/Deliver";
import { Download } from "@/components/Download";
import { Features } from "@/components/Features";
import { Hero } from "@/components/Hero";
import { Steps } from "@/components/Steps";
import { apkHref, asset } from "@/lib/assets";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero photo={asset("hero.webp")} />
      <Steps />
      <Features />
      <Deliver photo={asset("delivery.webp")} />
      <Download href={apkHref()} icon={asset("icon.png")} />
    </>
  );
}
