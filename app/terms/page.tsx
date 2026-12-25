import type { Metadata } from "next";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = { title: "Terms of service", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <Legal title="Terms of service" dates="Effective February 2025" sections={[
      ["Eligibility", "Users must provide accurate university details. Impersonation or uploading fraudulent ID cards will lead to immediate account suspension."],
      ["Acceptable use", "You must not place fake requests, harass delivery partners or attempt to bypass app security measures."],
      ["Disclaimers", "The service is provided “as is”. Delivery times are estimates and are not guaranteed. Muslim Majlis is not liable for network or operational delays."],
    ]} />
  );
}
