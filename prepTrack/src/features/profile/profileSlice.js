const initialState = {
  user: {
    name: "",
    email: "",
    college: "",
    targetRole: "",
  },
  settings: {
    theme: "system",
  },
};

import { createSlice } from "@reduxjs/toolkit";

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    updateProfile: (state, action) => {
      Object.assign(state.user, action.payload);
    },

    updateSettings: (state, action) => {
      Object.assign(state.settings, action.payload);
    },
  },
});

export const { updateProfile, updateSettings } = profileSlice.actions;

export default profileSlice.reducer;
