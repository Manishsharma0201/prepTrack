
import { createSlice } from "@reduxjs/toolkit";

const applicationsSlice = createSlice({
  name: "applications",
  initialState: {
    applications: [],
  },
  reducers: {
    addApplication: (state, action) => {
      state.applications.push(action.payload);
    },

    updateApplication: (state, action) => {
      const application = state.applications.find(
        (app) => app.id === action.payload.id
      );

      if (application) {
        Object.assign(application, action.payload);
      }
    },

    deleteApplication: (state, action) => {
      state.applications = state.applications.filter(
        (app) => app.id !== action.payload
      );
    },

    updateApplicationStatus: (state, action) => {
      const application = state.applications.find(
        (app) => app.id === action.payload.id
      );

      if (application) {
        application.status = action.payload.status;
        application.updatedAt = action.payload.updatedAt;
      }
    },
  },
});

export const {
  addApplication,
  updateApplication,
  deleteApplication,
  updateApplicationStatus,
} = applicationsSlice.actions;

export default applicationsSlice.reducer;
