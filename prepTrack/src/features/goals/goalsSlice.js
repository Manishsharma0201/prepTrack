import { createSlice } from "@reduxjs/toolkit";

const goalsSlice = createSlice({
  name: "goals",
  initialState: {
    goals: [],
  },
  reducers: {},
});

export default goalsSlice.reducer;