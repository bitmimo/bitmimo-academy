"use client";

import { useState } from "react";
import { usePercent, useAppDispatch, useAppSelector } from "@/store/hooks";
import { submitAnswer } from "@/store/progressSlice";
import type { Course } from "@/lib/types";
import { ProgressBar } from "./ProgressBar";

type Feedback = { choice: number; correct: boolean } | null;

/** Steps through a course's lessons and checks each review answer with the API. */
export function LessonPlayer({ course }: { course: Course }) {
  const dispatch = useAppDispatch();
  const learnerId = useAppSelector((s) => s.learner.id);
  const completed = useAppSelector((s) => s.progress.completed[course.id]) ?? [];
  const percent = usePercent(course.id, course.lessonCount);

  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const lesson = course.lessons[index];
  const total = course.lessons.length;

  const go = (step: number) => {
    setIndex((i) => Math.max(0, Math.min(total - 1, i + step)));
    setFeedback(null);
    setError(null);
  };

  const answer = async (choice: number) => {
    if (!learnerId || checking) return;
    setChecking(true);
    setError(null);
    try {
      const result = await dispatch(
        submitAnswer({ learnerId, courseId: course.id, lessonIndex: lesson.index, choice }),
      ).unwrap();
      setFeedback({ choice, correct: result.correct });
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setChecking(false);
    }
  };

  const optionState = (i: number) => {
    if (!feedback || feedback.choice !== i) return undefined;
    return feedback.correct ? "right" : "wrong";
  };

  const pager = (
    <div className="lesson-pager">
      <button type="button" className="btn" onClick={() => go(-1)} disabled={index === 0} aria-label="Previous lesson">
        &#171; PREV
      </button>
      <span className="led" style={{ color: "var(--purple-dark)" }}>
        {index + 1} / {total}
      </span>
      <button type="button" className="btn" onClick={() => go(1)} disabled={index === total - 1} aria-label="Next lesson">
        NEXT &#187;
      </button>
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div className="levels" role="group" aria-label="Level">
        <button type="button" className="btn" aria-pressed="true">
          BEGINNER
        </button>
        <button type="button" className="btn" disabled>
          INTERMEDIATE <span>(locked)</span>
        </button>
        <button type="button" className="btn" disabled>
          ADVANCED <span>(locked)</span>
        </button>
      </div>

      <p className="empty">
        {course.description} The Beginner level has {total} lessons. Finish them to unlock Intermediate, then Advanced,
        and earn your certificate.
      </p>

      <div className="lesson inset">
        <button type="button" className="btn lesson-arrow" onClick={() => go(-1)} disabled={index === 0} aria-label="Previous lesson">
          &lt;
        </button>
        <div className="lesson-body">
          <span className="label" style={{ color: "var(--green)", letterSpacing: 2 }}>
            LESSON {index + 1} OF {total}
          </span>
          <h3 className="heading-pixel" style={{ fontSize: 24 }}>
            {lesson.title}
          </h3>
          <p>{lesson.body}</p>
          <pre className="code inset">{lesson.code}</pre>
        </div>
        <button type="button" className="btn lesson-arrow" onClick={() => go(1)} disabled={index === total - 1} aria-label="Next lesson">
          &gt;
        </button>
      </div>
      {pager}

      <div className="question" role="group" aria-labelledby="question-title">
        <h3 id="question-title">QUESTION / REVIEW</h3>
        <p style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>{lesson.question}</p>
        {lesson.options.map((text, i) => (
          <button
            key={i}
            type="button"
            className="option"
            data-state={optionState(i)}
            onClick={() => answer(i)}
            disabled={!learnerId || checking}
          >
            <span className="letter">{"ABCD"[i]}.</span>
            <span>{text}</span>
            {optionState(i) === "right" && <span className="mark" style={{ color: "var(--green)" }}>CORRECT</span>}
            {optionState(i) === "wrong" && <span className="mark">NOT THIS ONE</span>}
          </button>
        ))}
        <div aria-live="polite">
          {feedback?.correct && (
            <p className="feedback" style={{ color: "var(--green)" }}>
              Correct! Lesson {index + 1} is marked complete.
            </p>
          )}
          {feedback && !feedback.correct && <p className="feedback">Not quite. Pick another answer.</p>}
          {!feedback && completed.includes(lesson.index) && (
            <p className="feedback" style={{ color: "var(--green)", fontWeight: 400 }}>
              You have finished this lesson. Answer again any time to review.
            </p>
          )}
          {error && <p className="feedback">{error}</p>}
        </div>
      </div>

      <div className="lesson-progress">
        <span style={{ fontSize: 12, fontWeight: 700 }}>
          Beginner progress: {completed.length} of {total}
        </span>
        <ProgressBar percent={percent} label={`${course.name} Beginner progress`} />
        <span className="led">{percent}%</span>
      </div>
    </div>
  );
}
