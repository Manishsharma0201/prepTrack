export const getLearningStatus = (progress) => {
  if (progress === 100) return "Completed";
  if (progress === 0) return "Not Started";
  return "In Progress";
};

export const getGoalStatus = (goal, today) => {
  if (goal.completed) return "Completed";
  if (goal.targetDate < today) return "Overdue";
  return "Pending";
};

export const isValidOptionalUrl = (value) => {
  if (typeof value !== "string") return false;
  if (!value.trim()) return true;

  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};