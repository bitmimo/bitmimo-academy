import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseList } from "@/components/CourseList";
import { CourseTile } from "@/components/CourseTile";
import { LessonPlayer } from "@/components/LessonPlayer";
import { Window } from "@/components/Window";
import { getCourse, getCourses } from "@/lib/catalog";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = await getCourse((await params).id);
  if (!course) return { title: "Course not found" };
  return {
    title: `Learn ${course.name}`,
    description: `${course.description} Beginner, Intermediate and Advanced levels, with a certificate on completion.`,
  };
}

export default async function CoursePage({ params }: Props) {
  const { id } = await params;
  const [course, courses] = await Promise.all([getCourse(id), getCourses()]);
  if (!course) notFound();

  return (
    <main className="main">
      <Window title="COURSES" as="h1">
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <CourseTile mono={course.mono} size={44} />
            <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span className="label">NOW STUDYING</span>
              <span className="heading-pixel">{course.name}</span>
            </span>
          </div>
          <details>
            <summary className="btn" style={{ listStyle: "none" }}>
              [+] CHANGE COURSE ({courses.length})
            </summary>
            <div style={{ marginTop: 10 }}>
              <CourseList courses={courses} currentId={course.id} />
            </div>
          </details>
        </div>
      </Window>
      <Window title={course.name}>
        <LessonPlayer course={course} />
      </Window>
    </main>
  );
}
