import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store";

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();

/** Percent of a course's lessons this learner has finished. */
export function usePercent(courseId: string, lessonCount: number): number {
  const done = useAppSelector((s) => s.progress.completed[courseId]?.length ?? 0);
  return lessonCount ? Math.round((done * 100) / lessonCount) : 0;
}
