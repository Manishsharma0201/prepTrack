
import {
  configureStore,
  combineReducers,
  createAction,
} from "@reduxjs/toolkit";

import dsaReducer from "../features/dsa/dsaSlice";
import learningReducer from "../features/learning/learningSlice";
import applicationsReducer from "../features/applications/applicationsSlice";
import goalsReducer from "../features/goals/goalsSlice";
import profileReducer from "../features/profile/profileSlice";

import { toast } from "sonner";

import {
  loadState,
  saveState,
} from "../services/storageService";

export const resetPreparationData = createAction(
  "app/resetPreparationData"
);

export const importPreparationData = createAction(
  "app/importPreparationData"
);

const appReducer = combineReducers({
  dsa: dsaReducer,
  learning: learningReducer,
  applications: applicationsReducer,
  goals: goalsReducer,
  profile: profileReducer,
});

const rootReducer = (state, action) => {
  if (resetPreparationData.match(action)) {
    state = {
      profile: state?.profile,
    };
  }

  if (importPreparationData.match(action)) {
    state = {
      dsa: action.payload.dsa,
      learning: action.payload.learning,
      applications: action.payload.applications,
      goals: action.payload.goals,
      profile: state?.profile,
    };
  }

  return appReducer(state, action);
};

const store = configureStore({
  reducer: rootReducer,
  preloadedState: loadState(),
});

let storageFailed = false;

store.subscribe(() => {
  const saved = saveState(store.getState());

  if (!saved && !storageFailed) {
    toast.error(
      "Unable to save changes locally. Export your data to avoid losing it.",
      {
        id: "storage-error",
        duration: Infinity,
      }
    );
  }

  if (saved && storageFailed) {
    toast.dismiss("storage-error");
    toast.success("Local storage is working again.");
  }

  storageFailed = !saved;
});

export default store;
