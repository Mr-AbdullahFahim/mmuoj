"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { CheckIcon, MailIcon } from "./icons";

export function CopyEmail() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2000);
  }

  return (
    <div className="space-y-2">
      <a href={`mailto:${site.email}`} className="underline-grow break-all font-semibold">{site.email}</a>
      <div>
        <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-4 text-sm hover:bg-white/10">
          {status === "copied" ? <CheckIcon /> : <MailIcon />}
          <span aria-live="polite">{status === "copied" ? "Copied" : status === "failed" ? "Couldn’t copy. Select the address above." : "Copy address"}</span>
        </button>
      </div>
    </div>
  );
}
