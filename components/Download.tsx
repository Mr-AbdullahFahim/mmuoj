"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { site } from "@/lib/site";
import { CheckIcon, DownloadIcon } from "./icons";

const install = [
  ["Download the APK", "Tap the button above on your Android phone."],
  ["Allow the install", "If Android asks, allow installs from your browser. You can turn this off afterwards."],
  ["Open the file", "Tap majlisGo in your downloads and choose Install."],
  ["Choose your role", "Sign up as a student or a delivery partner."],
];

export function Download({ href, icon }: { href: string | null; icon: string | null }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [started, setStarted] = useState(false);

  return (
    <section id="download" className="bg-deep py-20 text-white md:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-2">
        <div>
          {icon && <Image src={icon} alt="" width={80} height={80} className="mb-6 rounded-2xl" />}
          <h2 className="h2">Get majlisGo for Android</h2>
          <p className="mt-5 max-w-md text-lg text-white/85">One app for students who order and partners who deliver.</p>

          {href ? (
            <a href={href} download={`majlisGo-v${site.apk.version}.apk`} className="btn btn-lamp nudge mt-8 w-full sm:w-auto"
              onClick={() => { setStarted(true); dialog.current?.showModal(); }}>
              {started ? <CheckIcon /> : <DownloadIcon />}
              {started ? "Download started" : "Download APK"}
            </a>
          ) : (
            <button type="button" disabled className="btn btn-lamp mt-8 w-full sm:w-auto">Download opens soon</button>
          )}
          <p className="mt-4 text-sm text-white/70">Version {site.apk.version}, {site.apk.size}, {site.apk.android}</p>
        </div>

        <div>
          <h3 className="text-2xl font-bold">Installing it</h3>
          <div className="mt-4 divide-y divide-white/15">
            {install.map(([title, text], i) => (
              <details key={title} name="install" open={i === 0} className="group">
                <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 font-semibold hover:text-lamp">
                  <span className="w-5 text-lamp">{i + 1}</span>
                  <span className="flex-1">{title}</span>
                  <span aria-hidden="true" className="text-2xl transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="rise pb-5 pl-9 text-white/80">{text}</p>
              </details>
            ))}
          </div>
        </div>
      </div>

      <dialog ref={dialog} aria-labelledby="thanks" className="w-[min(92vw,24rem)] rounded-3xl bg-white p-8 text-center text-ink">
        <h3 id="thanks" className="text-3xl font-bold">Shukran!</h3>
        <p className="mt-3 text-ink/75">Your download has started. May this app bring ease to your Ramadan.</p>
        <form method="dialog"><button className="btn btn-leaf mt-6 w-full">Close</button></form>
      </dialog>
    </section>
  );
}
