import { createSlice } from "@reduxjs/toolkit";

// {
//   id: "unique-id",
//   title: "React Redux Toolkit",
//   category: "React",
//   resourceUrl: "https://...",
//   progress: 50,
//   notes: "",
//   createdAt: "date",
//   updatedAt: "date"
// }
const learningSlice = createSlice({
  name: "learning",
  initialState: {
    resources: [],
  },
  reducers: {},
});

export default learningSlice.reducer;