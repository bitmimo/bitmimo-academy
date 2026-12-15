import type { Metadata } from "next";
import { CareerList } from "@/components/CareerList";
import { Window } from "@/components/Window";
import { getCareers } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Career paths",
  description: "Ten software career paths, each with the courses that get you there and a career certificate.",
};

export default async function CareersPage() {
  const careers = await getCareers();
  return (
    <main className="main">
      <Window title="CAREERS" as="h1">
        <p className="empty" style={{ marginBottom: 12 }}>
          Our {careers.length} top career paths. Pick one to see its courses and start studying. Finish every course
          on a path to earn its career certificate.
        </p>
        <CareerList careers={careers} />
      </Window>
    </main>
  );
}
