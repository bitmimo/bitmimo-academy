import "server-only";
import { connection } from "next/server";
import { serverRequest } from "./graphql";
import type { Career, CareerSummary, Course, CourseSummary } from "./types";

// Pages render per request (after connection()), so `next build` never needs the API.
// The fetch cache in serverRequest keeps the API from being hit on every view.

const SUMMARY = "id name mono usage description lessons { index }";
const FULL = "id name mono usage description lessons { index title body code question options }";

type RawSummary = Omit<CourseSummary, "lessonCount"> & { lessons: { index: number }[] };
const toSummary = ({ lessons, ...c }: RawSummary): CourseSummary => ({ ...c, lessonCount: lessons.length });
const withCount = (c: Omit<Course, "lessonCount">): Course => ({ ...c, lessonCount: c.lessons.length });

export async function getCourses(): Promise<CourseSummary[]> {
  await connection();
  const data = await serverRequest<{ courses: RawSummary[] }>(`{ courses { ${SUMMARY} } }`);
  return data.courses.map(toSummary);
}

export async function getCourse(id: string): Promise<Course | null> {
  await connection();
  const data = await serverRequest<{ course: Omit<Course, "lessonCount"> | null }>(
    `query Course($id: ID!) { course(id: $id) { ${FULL} } }`,
    { id },
  );
  return data.course ? withCount(data.course) : null;
}

export async function getCareers(): Promise<CareerSummary[]> {
  await connection();
  const data = await serverRequest<{ careers: CareerSummary[] }>(
    "{ careers { id title languages focus courses { id name } } }",
  );
  return data.careers;
}

export async function getCareer(id: string): Promise<Career | null> {
  await connection();
  const data = await serverRequest<{ career: (Omit<Career, "courses"> & { courses: Omit<Course, "lessonCount">[] }) | null }>(
    `query Career($id: ID!) { career(id: $id) { id title languages focus otherLanguages courses { ${FULL} } } }`,
    { id },
  );
  return data.career ? { ...data.career, courses: data.career.courses.map(withCount) } : null;
}
