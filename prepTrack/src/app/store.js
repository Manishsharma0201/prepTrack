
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

store.subscribe(() => {
  saveState(store.getState());
});

export default store;
