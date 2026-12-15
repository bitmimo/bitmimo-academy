import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CareerList } from "@/components/CareerList";
import { CareerStudy } from "@/components/CareerStudy";
import { Window } from "@/components/Window";
import { getCareer, getCareers } from "@/lib/catalog";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const career = await getCareer((await params).id);
  if (!career) return { title: "Career path not found" };
  return { title: `${career.title} career path`, description: career.focus };
}

export default async function CareerPage({ params }: Props) {
  const { id } = await params;
  const [career, careers] = await Promise.all([getCareer(id), getCareers()]);
  if (!career) notFound();

  return (
    <main className="main">
      <CareerStudy career={career}>
        <Window title="CAREERS" as="h1">
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span className="label">YOUR CAREER PATH</span>
            <span className="heading-pixel">{career.title}</span>
            <p className="empty">
              <strong>Primary languages:</strong> {career.languages}
            </p>
            <p className="empty">
              <strong>Core focus:</strong> {career.focus}
            </p>
            <details>
              <summary className="btn" style={{ listStyle: "none" }}>
                [+] CHANGE CAREER PATH ({careers.length})
              </summary>
              <div style={{ marginTop: 10 }}>
                <CareerList careers={careers} currentId={career.id} />
              </div>
            </details>
          </div>
        </Window>
      </CareerStudy>
    </main>
  );
}
