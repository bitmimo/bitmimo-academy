export type Lesson = {
  index: number;
  title: string;
  body: string;
  code: string;
  question: string;
  options: string[];
};

export type CourseSummary = {
  id: string;
  name: string;
  mono: string;
  usage: string;
  description: string;
  lessonCount: number;
};

export type Course = CourseSummary & { lessons: Lesson[] };

export type CareerSummary = {
  id: string;
  title: string;
  languages: string;
  focus: string;
  courses: { id: string; name: string }[];
};

export type Career = Omit<CareerSummary, "courses"> & {
  otherLanguages: string | null;
  courses: Course[];
};

export type CourseProgress = { courseId: string; completedLessons: number[]; percent: number };
