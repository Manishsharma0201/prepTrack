
import { createSelector } from "@reduxjs/toolkit";

export const selectGoals = (state) => state.goals.goals;

export const selectGoalStats = createSelector(
  [
    selectGoals,
    (_, today) => today,
  ],
  (goals, today) => {
    const total = goals.length;

    const completed = goals.filter(
      (goal) => goal.completed
    ).length;

    const overdue = goals.filter(
      (goal) =>
        !goal.completed && goal.targetDate < today
    ).length;

    return {
      total,
      completed,
      overdue,
      pending: total - completed - overdue,
      completionRate: total
        ? Math.round((completed / total) * 100)
        : 0,
    };
  }
);

export const selectUpcomingGoals = createSelector(
  [
    selectGoals,
    (_, today) => today,
  ],
  (goals, today) =>
    goals
      .filter(
        (goal) =>
          !goal.completed && goal.targetDate >= today
      )
      .sort((a, b) =>
        a.targetDate.localeCompare(b.targetDate)
      )
      .slice(0, 5)
);
