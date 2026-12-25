
const STORAGE_KEY = "preptrack_state";

export const loadState = () => {
  try {
    const savedState = localStorage.getItem(STORAGE_KEY);

    if (!savedState) return undefined;

    const parsed = JSON.parse(savedState);

    if (!parsed || typeof parsed !== "object") {
      return undefined;
    }

    const validState = {};

    const collections = {
      dsa: "questions",
      learning: "resources",
      applications: "applications",
      goals: "goals",
    };

    for (const [slice, collection] of Object.entries(collections)) {
      if (Array.isArray(parsed[slice]?.[collection])) {
        validState[slice] = {
          [collection]: parsed[slice][collection],
        };
      }
    }

    return validState;
  } catch (error) {
    console.error("Failed to load saved state:", error);
    return undefined;
  }
};

export const saveState = (state) => {
  try {
    const persistentState = {
      dsa: state.dsa,
      learning: state.learning,
      applications: state.applications,
      goals: state.goals,
    };

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(persistentState)
    );
  } catch (error) {
    console.error("Failed to save state:", error);
  }
};
