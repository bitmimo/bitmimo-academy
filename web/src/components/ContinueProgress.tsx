"use client";

import Link from "next/link";
import { useAppSelector } from "@/store/hooks";
import type { CourseSummary } from "@/lib/types";
import { CourseTile } from "./CourseTile";
import { ProgressBar } from "./ProgressBar";

/** Courses this learner has started, most complete first. */
export function ContinueProgress({ courses }: { courses: CourseSummary[] }) {
  const completed = useAppSelector((s) => s.progress.completed);
  const status = useAppSelector((s) => s.progress.status);

  const started = courses
    .map((c) => {
      const done = completed[c.id]?.length ?? 0;
      return { ...c, done, percent: Math.round((done * 100) / c.lessonCount) };
    })
    .filter((c) => c.done > 0)
    .sort((a, b) => b.percent - a.percent);

  if (status === "idle" || status === "loading") return <p className="empty">Loading your progress&#8230;</p>;
  if (started.length === 0) {
    return (
      <p className="empty">
        {status === "offline" ? "Progress is unavailable right now. " : "You have not started a course yet. "}
        <Link href="/courses">Pick your first course &#187;</Link>
      </p>
    );
  }

  return (
    <div className="rows">
      {started.map((c) => (
        <div className="row" key={c.id}>
          <CourseTile mono={c.mono} />
          <span className="row-name">
            <strong>{c.name}</strong> &#183; Beginner &#183; {c.done} of {c.lessonCount} lessons
          </span>
          <ProgressBar percent={c.percent} label={`${c.name} progress`} />
          <span className="led" style={{ minWidth: 44 }}>
            {c.percent}%
          </span>
          <Link href={`/courses/${c.id}`} className="btn">
            CONTINUE &#187;
          </Link>
        </div>
      ))}
    </div>
  );
}
