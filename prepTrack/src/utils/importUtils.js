
const isObject = (value) =>
  value !== null &&
  typeof value === "object" &&
  !Array.isArray(value);

const isString = (value) => typeof value === "string";

const isRequiredString = (value) =>
  isString(value) && value.trim().length > 0;

const isTimestamp = (value) =>
  isString(value) && Number.isFinite(Date.parse(value));

const isDate = (value) => {
  if (!isString(value) || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00Z`);

  return (
    Number.isFinite(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
};

const isValidUrl = (value) => {
  if (value === "") return true;
  if (!isString(value)) return false;

  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

const isBaseRecord = (record) =>
  isObject(record) &&
  isRequiredString(record.id) &&
  isTimestamp(record.createdAt) &&
  isTimestamp(record.updatedAt);

const validators = {
  dsa: (record) =>
    isBaseRecord(record) &&
    isRequiredString(record.title) &&
    isRequiredString(record.topic) &&
    isString(record.platform) &&
    ["", "Easy", "Medium", "Hard"].includes(record.difficulty) &&
    ["Not Started", "In Progress", "Solved"].includes(record.status) &&
    isValidUrl(record.problemUrl) &&
    isString(record.notes) &&
    (record.completedAt === null ||
      isTimestamp(record.completedAt)),

  learning: (record) =>
    isBaseRecord(record) &&
    isRequiredString(record.title) &&
    isRequiredString(record.category) &&
    isValidUrl(record.resourceUrl) &&
    isString(record.notes) &&
    Number.isInteger(record.progress) &&
    record.progress >= 0 &&
    record.progress <= 100,

  applications: (record) =>
    isBaseRecord(record) &&
    isRequiredString(record.company) &&
    isRequiredString(record.role) &&
    isDate(record.applicationDate) &&
    isValidUrl(record.jobUrl) &&
    isString(record.notes) &&
    [
      "Applied",
      "Assessment",
      "Interview",
      "Selected",
      "Rejected",
      "Withdrawn",
    ].includes(record.status),

  goals: (record) =>
    isBaseRecord(record) &&
    isRequiredString(record.title) &&
    isString(record.description) &&
    isDate(record.targetDate) &&
    ["Low", "Medium", "High"].includes(record.priority) &&
    typeof record.completed === "boolean" &&
    (record.completedAt === null ||
      isTimestamp(record.completedAt)),
};

const collections = {
  dsa: "questions",
  learning: "resources",
  applications: "applications",
  goals: "goals",
};

export function validateBackup(backup) {
  if (!isObject(backup) || backup.version !== 1) {
    throw new Error("Unsupported or invalid backup version.");
  }

  if (!isObject(backup.data)) {
    throw new Error("Backup does not contain preparation data.");
  }

  const validatedData = {};

  for (const [slice, collection] of Object.entries(collections)) {
    const records = backup.data[slice]?.[collection];

    if (!Array.isArray(records)) {
      throw new Error(`Missing or invalid ${collection} collection.`);
    }

    const ids = new Set();

    records.forEach((record, index) => {
      if (!validators[slice](record)) {
        throw new Error(
          `Invalid record in ${collection} at position ${index + 1}.`
        );
      }

      if (ids.has(record.id)) {
        throw new Error(`Duplicate record ID found in ${collection}.`);
      }

      ids.add(record.id);
    });

    validatedData[slice] = {
      [collection]: records,
    };
  }

  return validatedData;
}

export async function readBackupFile(file) {
  if (!file) {
    throw new Error("Select a backup file.");
  }

  if (!file.name.toLowerCase().endsWith(".json")) {
    throw new Error("Please select a JSON backup file.");
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Backup file must be smaller than 5 MB.");
  }

  const text = await file.text();

  let backup;

  try {
    backup = JSON.parse(text);
  } catch {
    throw new Error("The selected file contains invalid JSON.");
  }

  return validateBackup(backup);
}
