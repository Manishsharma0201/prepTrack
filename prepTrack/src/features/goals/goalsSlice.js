
import { createSlice } from "@reduxjs/toolkit";

const goalsSlice = createSlice({
  name: "goals",
  initialState: {
    goals: [],
  },
  reducers: {
    addGoal: (state, action) => {
      state.goals.push(action.payload);
    },

    updateGoal: (state, action) => {
      const goal = state.goals.find(
        (goal) => goal.id === action.payload.id
      );

      if (goal) {
        Object.assign(goal, action.payload);
      }
    },

    deleteGoal: (state, action) => {
      state.goals = state.goals.filter(
        (goal) => goal.id !== action.payload
      );
    },

    toggleGoal: (state, action) => {
      const goal = state.goals.find(
        (goal) => goal.id === action.payload.id
      );

      if (goal) {
        goal.completed = !goal.completed;
        goal.completedAt = goal.completed
          ? action.payload.timestamp
          : null;
        goal.updatedAt = action.payload.timestamp;
      }
    },
  },
});

export const {
  addGoal,
  updateGoal,
  deleteGoal,
  toggleGoal,
} = goalsSlice.actions;

export default goalsSlice.reducer;
