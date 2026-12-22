import { configureStore } from "@reduxjs/toolkit";

import dsaReducer from "../features/dsa/dsaSlice";
import learningReducer from "../features/learning/learningSlice";
import applicationsReducer from "../features/applications/applicationsSlice";
import goalsReducer from "../features/goals/goalsSlice";
import profileReducer from "../features/profile/profileSlice";

export const store = configureStore({
  reducer: {
    dsa: dsaReducer,
    learning: learningReducer,
    applications: applicationsReducer,
    goals: goalsReducer,
    profile: profileReducer,
  },
});