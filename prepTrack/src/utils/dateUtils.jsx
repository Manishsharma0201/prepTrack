
export const getTodayDate = () => {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const formatDate = (date) => {
  if (!date) return "";

  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );
};

export const isOverdue = (targetDate, completed) => {
  return !completed && targetDate < getTodayDate();
};

export const getDaysRemaining = (targetDate) => {
  const target = Date.parse(targetDate);
  const today = Date.parse(getTodayDate());

  return Math.round((target - today) / 86400000);
};
