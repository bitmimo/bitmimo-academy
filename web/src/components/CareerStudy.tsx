"use client";

import { useState } from "react";
import { useAppSelector } from "@/store/hooks";
import type { Career } from "@/lib/types";
import { LessonPlayer } from "./LessonPlayer";
import { ProgressBar } from "./ProgressBar";
import { Window } from "./Window";

/** Career progress panel plus the lesson player for whichever course on the path is picked. */
export function CareerStudy({ career, children }: { career: Career; children: React.ReactNode }) {
  const [courseId, setCourseId] = useState(career.courses[0].id);
  const completed = useAppSelector((s) => s.progress.completed);

  const courses = career.courses.map((c) => ({
    ...c,
    percent: Math.round(((completed[c.id]?.length ?? 0) * 100) / c.lessonCount),
  }));
  const pathPercent = Math.round(courses.reduce((sum, c) => sum + c.percent, 0) / courses.length);
  const course = career.courses.find((c) => c.id === courseId) ?? career.courses[0];

  return (
    <>
      <div className="split">
        {children}
        <Window title="CAREER PROGRESS">
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <p className="heading-pixel" style={{ fontSize: 18 }}>
              {career.title}
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <ProgressBar percent={pathPercent} label={`${career.title} path progress`} />
              <span className="led">{pathPercent}%</span>
            </div>
            <span className="label">COURSES ON THIS PATH: PICK ONE TO STUDY</span>
            <div className="path-courses">
              {courses.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="btn path-course"
                  aria-pressed={c.id === course.id}
                  onClick={() => setCourseId(c.id)}
                >
                  <span style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                    <span>{c.name}</span>
                    <span className="led" style={{ fontSize: 18, fontWeight: 400 }}>
                      {c.percent}%
                    </span>
                  </span>
                  <ProgressBar percent={c.percent} label={`${c.name} progress`} />
                </button>
              ))}
            </div>
            {career.otherLanguages && (
              <p className="empty muted" style={{ fontSize: 12 }}>
                Also used on this path, not in our catalog yet: {career.otherLanguages}
              </p>
            )}
            <p className="empty" style={{ fontSize: 12 }}>
              Finish every course on this path to earn its career certificate.
            </p>
          </div>
        </Window>
      </div>
      <Window title={course.name}>
        <LessonPlayer key={course.id} course={course} />
      </Window>
    </>
  );
}
