import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <Legal title="Privacy policy" dates="Effective February 2025" sections={[
      ["Data collection", "We collect your full name, email, mobile or WhatsApp number and faculty details. For verification, we collect images of your University ID card."],
      ["Location data", "Foreground location is accessed only during active delivery sessions, to support navigation and confirm delivery points using Supabase and the Google Maps API."],
      ["Payments", "majlisGo uses offline payments only. We do not collect or store bank or card details."],
      ["Security", "We use email OTP verification and secure backend storage, with access limited to authorised admins."],
      ["Contact", `Questions about your data: ${site.email}`],
    ]} />
  );
}
