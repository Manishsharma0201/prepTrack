
import { getTodayDate } from "./dateUtils";

export const exportPreparationData = (state) => {
  const data = {
    version: 1,
    exportedAt: new Date().toISOString(),
    data: {
      dsa: state.dsa,
      learning: state.learning,
      applications: state.applications,
      goals: state.goals,
    },
  };

  const blob = new Blob(
    [JSON.stringify(data, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = `preptrack-backup-${getTodayDate()}.json`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
