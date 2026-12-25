
import { createSelector } from "@reduxjs/toolkit";

export const selectResources = (state) =>
  state.learning.resources;

export const selectLearningStats = createSelector(
  [selectResources],
  (resources) => {
    const total = resources.length;

    const completed = resources.filter(
      (r) => r.progress === 100
    ).length;

    const inProgress = resources.filter(
      (r) => r.progress > 0 && r.progress < 100
    ).length;

    const totalProgress = resources.reduce(
      (sum, resource) => sum + resource.progress,
      0
    );

    return {
      total,
      completed,
      inProgress,
      notStarted: total - completed - inProgress,
      averageProgress: total
        ? Math.round(totalProgress / total)
        : 0,
    };
  }
);
