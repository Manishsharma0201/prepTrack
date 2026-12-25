import { configureStore } from "@reduxjs/toolkit";

import dsaReducer from "../features/dsa/dsaSlice";
import learningReducer from "../features/learning/learningSlice";
import applicationsReducer from "../features/applications/applicationsSlice";
import goalsReducer from "../features/goals/goalsSlice";
import profileReducer from "../features/profile/profileSlice";

import { loadState, saveState } from "../services/storageService";

const store = configureStore({
  reducer: {
    dsa: dsaReducer,
    learning: learningReducer,
    applications: applicationsReducer,
    goals: goalsReducer,
    profile: profileReducer,
  },

  preloadedState: loadState(),
});

store.subscribe(() => {
  saveState(store.getState());
});

export default store;
