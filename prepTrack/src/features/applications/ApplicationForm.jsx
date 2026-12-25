
import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  addApplication,
  updateApplication,
} from "./applicationsSlice";

export const APPLICATION_STATUSES = [
  "Applied",
  "Assessment",
  "Interview",
  "Selected",
  "Rejected",
  "Withdrawn",
];

function ApplicationForm({ application = null, onClose }) {
  const dispatch = useDispatch();
  const isEditing = Boolean(application);

  const [formData, setFormData] = useState({
    company: application?.company ?? "",
    role: application?.role ?? "",
    applicationDate:
      application?.applicationDate ??
      new Date().toLocaleDateString("en-CA"),
    jobUrl: application?.jobUrl ?? "",
    status: application?.status ?? "Applied",
    notes: application?.notes ?? "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const company = formData.company.trim();
    const role = formData.role.trim();

    if (!company || !role) return;

    const now = new Date().toISOString();

    const data = {
      ...formData,
      company,
      role,
      updatedAt: now,
    };

    if (isEditing) {
      dispatch(
        updateApplication({
          id: application.id,
          ...data,
        })
      );
    } else {
      dispatch(
        addApplication({
          id: crypto.randomUUID(),
          ...data,
          createdAt: now,
        })
      );
    }

    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        name="company"
        value={formData.company}
        onChange={handleChange}
        placeholder="Company name"
        required
      />

      <input
        name="role"
        value={formData.role}
        onChange={handleChange}
        placeholder="Job role"
        required
      />

      <div>
        <label htmlFor="applicationDate">Application date</label>
        <input
          id="applicationDate"
          name="applicationDate"
          type="date"
          value={formData.applicationDate}
          onChange={handleChange}
          required
        />
      </div>

      <input
        name="jobUrl"
        type="url"
        value={formData.jobUrl}
        onChange={handleChange}
        placeholder="Job URL (optional)"
      />

      <select
        name="status"
        value={formData.status}
        onChange={handleChange}
      >
        {APPLICATION_STATUSES.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>

      <textarea
        name="notes"
        value={formData.notes}
        onChange={handleChange}
        placeholder="Notes (optional)"
      />

      <div className="flex gap-3">
        <button type="submit">
          {isEditing ? "Update Application" : "Add Application"}
        </button>

        <button type="button" onClick={onClose}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default ApplicationForm;
