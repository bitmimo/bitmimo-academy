import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

// Until accounts exist, each browser gets an anonymous learner id kept in localStorage.
export type LearnerState = { id: string | null };

const learnerSlice = createSlice({
  name: "learner",
  initialState: { id: null } as LearnerState,
  reducers: {
    learnerIdentified(state, action: PayloadAction<string>) {
      state.id = action.payload;
    },
  },
});

export const { learnerIdentified } = learnerSlice.actions;
export default learnerSlice.reducer;
