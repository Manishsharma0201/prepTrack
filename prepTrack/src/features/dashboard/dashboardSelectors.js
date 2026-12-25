
import { createSelector } from "@reduxjs/toolkit";

import { selectQuestions } from "../dsa/dsaSelectors";
import { selectResources } from "../learning/learningSelectors";
import { selectApplications } from "../applications/applicationSelectors";
import { selectGoals } from "../goals/goalSelectors";

export const selectRecentActivity = createSelector(
  [
    selectQuestions,
    selectResources,
    selectApplications,
    selectGoals,
  ],
  (questions, resources, applications, goals) => {
    const activity = [
      ...questions.map((question) => ({
        id: `dsa-${question.id}`,
        type: "dsa",
        title: question.title,
        description:
          question.status === "Solved"
            ? "Solved DSA question"
            : `DSA question · ${question.status}`,
        timestamp:
          question.updatedAt ??
          question.completedAt ??
          question.createdAt,
      })),

      ...resources.map((resource) => ({
        id: `learning-${resource.id}`,
        type: "learning",
        title: resource.title,
        description: `Learning progress · ${resource.progress}%`,
        timestamp: resource.updatedAt ?? resource.createdAt,
      })),

      ...applications.map((application) => ({
        id: `application-${application.id}`,
        type: "application",
        title: `${application.company} — ${application.role}`,
        description: `Application · ${application.status}`,
        timestamp:
          application.updatedAt ?? application.createdAt,
      })),

      ...goals.map((goal) => ({
        id: `goal-${goal.id}`,
        type: "goal",
        title: goal.title,
        description: goal.completed
          ? "Goal completed"
          : "Goal pending",
        timestamp: goal.updatedAt ?? goal.createdAt,
      })),
    ];

    return activity
      .filter((item) =>
        Number.isFinite(Date.parse(item.timestamp))
      )
      .sort(
        (a, b) =>
          Date.parse(b.timestamp) - Date.parse(a.timestamp)
      )
      .slice(0, 6);
  }
);
