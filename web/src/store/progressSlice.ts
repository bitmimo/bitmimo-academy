import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { clientRequest } from "@/lib/graphql";
import type { CourseProgress } from "@/lib/types";

type Status = "idle" | "loading" | "ready" | "offline";

export type ProgressState = {
  /** Completed lesson indexes, by course id. */
  completed: Record<string, number[]>;
  status: Status;
};

const initialState: ProgressState = { completed: {}, status: "idle" };

export const fetchProgress = createAsyncThunk("progress/fetch", async (learnerId: string) => {
  const data = await clientRequest<{ progress: CourseProgress[] }>(
    "query Progress($learnerId: ID!) { progress(learnerId: $learnerId) { courseId completedLessons } }",
    { learnerId },
  );
  return data.progress;
});

export const submitAnswer = createAsyncThunk(
  "progress/submitAnswer",
  async (input: { learnerId: string; courseId: string; lessonIndex: number; choice: number }) => {
    const data = await clientRequest<{ submitAnswer: { correct: boolean; courseId: string; lessonIndex: number } }>(
      `mutation Submit($input: SubmitAnswerInput!) {
        submitAnswer(input: $input) { correct courseId lessonIndex }
      }`,
      { input },
    );
    return data.submitAnswer;
  },
);

const progressSlice = createSlice({
  name: "progress",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProgress.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProgress.fulfilled, (state, action) => {
        state.status = "ready";
        // Merge: answers given while the request was in flight must not be lost.
        for (const p of action.payload) {
          const merged = new Set([...(state.completed[p.courseId] ?? []), ...p.completedLessons]);
          state.completed[p.courseId] = [...merged].sort((a, b) => a - b);
        }
      })
      .addCase(fetchProgress.rejected, (state) => {
        state.status = "offline";
      })
      .addCase(submitAnswer.fulfilled, (state, action) => {
        const { correct, courseId, lessonIndex } = action.payload;
        if (!correct) return;
        const done = state.completed[courseId] ?? [];
        if (!done.includes(lessonIndex)) {
          state.completed[courseId] = [...done, lessonIndex].sort((a, b) => a - b);
        }
      });
  },
});

export default progressSlice.reducer;
