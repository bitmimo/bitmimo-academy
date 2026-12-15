import Link from "next/link";
import type { CareerSummary } from "@/lib/types";

export function CareerList({ careers, currentId }: { careers: CareerSummary[]; currentId?: string }) {
  return (
    <div className="list">
      {careers.map((c, i) => (
        <Link
          key={c.id}
          href={`/careers/${c.id}`}
          className="list-item"
          aria-current={c.id === currentId ? "page" : undefined}
          style={{ flexDirection: "column", alignItems: "flex-start", gap: 4 }}
        >
          <span style={{ fontSize: 14, fontWeight: 700 }}>
            {i + 1}. {c.title}
          </span>
          <span className="muted" style={{ fontSize: 12, lineHeight: 1.5 }}>
            <strong>Primary languages:</strong> {c.languages}
          </span>
          <span className="muted" style={{ fontSize: 12, lineHeight: 1.5 }}>
            <strong>Core focus:</strong> {c.focus}
          </span>
        </Link>
      ))}
    </div>
  );
}
