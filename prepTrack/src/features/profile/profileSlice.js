import { createSlice } from "@reduxjs/toolkit";

const profileSlice = createSlice({
  name: "profile",
  initialState: {
    user: null,
    settings: {},
  },
  reducers: {},
});

export default profileSlice.reducer;
