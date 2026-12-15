import { configureStore } from "@reduxjs/toolkit";
import learner from "./learnerSlice";
import progress from "./progressSlice";

// One store per request on the server and one per tab in the browser,
// so learner data never leaks between users.
export const makeStore = () => configureStore({ reducer: { learner, progress } });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
