import Link from "next/link";
import type { CourseSummary } from "@/lib/types";
import { CourseTile } from "./CourseTile";

export function CourseList({ courses, currentId }: { courses: CourseSummary[]; currentId?: string }) {
  return (
    <div className="list">
      {courses.map((c, i) => (
        <Link
          key={c.id}
          href={`/courses/${c.id}`}
          className="list-item"
          aria-current={c.id === currentId ? "page" : undefined}
        >
          <span style={{ width: 28, fontSize: 13, fontWeight: 700 }}>{i + 1}.</span>
          <CourseTile mono={c.mono} size={40} />
          <span style={{ flex: "0 0 120px", fontSize: 14, fontWeight: 700 }}>{c.name}</span>
          <span className="led" style={{ flex: "0 0 64px", fontSize: 20 }} title="Share of developers who use it">
            {c.usage}
          </span>
          <span className="muted" style={{ flex: "1 1 240px", fontSize: 13 }}>
            {c.description}
          </span>
        </Link>
      ))}
    </div>
  );
}
