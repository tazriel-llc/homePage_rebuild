import type { Metadata } from "next";
import MadeInAddisExperience from "@/components/sections/made-in-addis-experience";

export const metadata: Metadata = {
  title: "Outsourcing to Ethiopia: Talent, Time Zone & Reliability | Tazriel",
  description:
    "Tazriel's delivery team works from Addis Ababa, Ethiopia. See the talent, time zone, and power facts behind our 24/7 support.",
  alternates: { canonical: "/why-addis-ababa" },
};

export default function MadeInAddisPage() {
  return <MadeInAddisExperience />;
}
