import { createSlice } from "@reduxjs/toolkit";

// {
//   id: "unique-id",
//   title: "Two Sum",
//   platform: "LeetCode",
//   topic: "Arrays",
//   difficulty: "Easy",
//   status: "Solved",
//   url: "https://...",
//   notes: "",
//   createdAt: "date",
//   completedAt: "date"
// }
const dsaSlice = createSlice({
  name: "dsa",
  initialState: {
    questions: [],
  },
  reducers: {
    addQuestion: (state, action) => {
      state.questions.push(action.payload);
    },
    updateQuestion: (state, action) => {
      const ques = state.questions.find(
        (question) => question.id === action.payload.id,
      );
      if (ques) {
        Object.assign(ques, action.payload);
      }
    },
    deleteQuestion: (state, action) => {
      const afterDelete = state.questions.filter(
        (question) => question.id !== action.payload,
      );
      state.questions = afterDelete;
    },
    updateQuestionStatus: (state, action) => {
      const ques = state.questions.find(
        (question) => question.id === action.payload.id,
      );
      if (ques){
        ques.status = action.payload.status;
        ques.completedAt = action.payload.completedAt;
        ques.updatedAt = action.payload.updatedAt;
      } 
    },
  },
});

export const {addQuestion, updateQuestion, deleteQuestion, updateQuestionStatus} = dsaSlice.actions;
export default dsaSlice.reducer;
