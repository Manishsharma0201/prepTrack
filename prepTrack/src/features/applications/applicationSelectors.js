
import { createSelector } from "@reduxjs/toolkit";

export const selectApplications = (state) =>
  state.applications.applications;

export const selectApplicationStats = createSelector(
  [selectApplications],
  (applications) => {
    const counts = {
      Applied: 0,
      Assessment: 0,
      Interview: 0,
      Selected: 0,
      Rejected: 0,
      Withdrawn: 0,
    };

    applications.forEach((app) => {
      if (Object.hasOwn(counts, app.status)) {
        counts[app.status]++;
      }
    });

    return {
      total: applications.length,
      active:
        counts.Applied +
        counts.Assessment +
        counts.Interview,
      selected: counts.Selected,
      rejected: counts.Rejected,
      withdrawn: counts.Withdrawn,
      statusDistribution: Object.entries(counts).map(
        ([name, value]) => ({ name, value })
      ),
    };
  }
);
