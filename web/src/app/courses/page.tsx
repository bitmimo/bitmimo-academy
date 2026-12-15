import type { Metadata } from "next";
import { CourseList } from "@/components/CourseList";
import { Window } from "@/components/Window";
import { getCourses } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Courses",
  description: "Ten programming courses, from JavaScript and Python to SQL and PowerShell.",
};

export default async function CoursesPage() {
  const courses = await getCourses();
  return (
    <main className="main">
      <Window title="COURSES" as="h1">
        <p className="empty" style={{ marginBottom: 12 }}>
          These are the {courses.length} courses we offer. Pick one to start its first lesson.
        </p>
        <CourseList courses={courses} />
      </Window>
    </main>
  );
}
