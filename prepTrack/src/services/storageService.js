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

    const profile = parsed.profile;

if (profile && typeof profile === "object") {
  const fields = ["name", "email", "college", "targetRole"];

  validState.profile = {
    user: Object.fromEntries(
      fields.map((field) => [
        field,
        typeof profile.user?.[field] === "string"
          ? profile.user[field]
          : "",
      ])
    ),
    settings:
      profile.settings &&
      typeof profile.settings === "object" &&
      !Array.isArray(profile.settings)
        ? profile.settings
        : {},
  };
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
      profile: state.profile,
    };

    localStorage.setItem(
      "preptrack_state",
      JSON.stringify(persistentState)
    );

    return true;
  } catch (error) {
    console.error("Failed to save preparation data:", error);
    return false;
  }
};
