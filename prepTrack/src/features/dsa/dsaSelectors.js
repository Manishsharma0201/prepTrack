
import { createSelector } from "@reduxjs/toolkit";

export const selectQuestions = (state) => state.dsa.questions;

export const selectDSAStats = createSelector(
  [selectQuestions],
  (questions) => {
    const total = questions.length;

    const solved = questions.filter(
      (q) => q.status === "Solved"
    ).length;

    const inProgress = questions.filter(
      (q) => q.status === "In Progress"
    ).length;

    return {
      total,
      solved,
      inProgress,
      notStarted: total - solved - inProgress,
      completionRate: total
        ? Math.round((solved / total) * 100)
        : 0,
    };
  }
);

export const selectDSADifficultyStats = createSelector(
  [selectQuestions],
  (questions) => {
    const difficulties = [
      "Easy",
      "Medium",
      "Hard",
      "Unspecified",
    ];

    return difficulties.map((difficulty) => {
      const matching = questions.filter(
        (question) =>
          (question.difficulty || "Unspecified") === difficulty
      );

      return {
        difficulty,
        total: matching.length,
        solved: matching.filter(
          (question) => question.status === "Solved"
        ).length,
      };
    });
  }
);
