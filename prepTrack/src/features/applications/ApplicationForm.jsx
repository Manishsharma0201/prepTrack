
import { useState } from "react";
import { useDispatch } from "react-redux";
import { X, Save } from "lucide-react";
import { toast } from "sonner";

import {
  addApplication,
  updateApplication,
} from "./applicationsSlice";

import Button from "../../components/common/Button";
import { getTodayDate } from "../../utils/dateUtils";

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
    applicationDate: application?.applicationDate ?? getTodayDate(),
    status: application?.status ?? "Applied",
    jobUrl: application?.jobUrl ?? "",
    notes: application?.notes ?? "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = Object.fromEntries(
      Object.entries(formData).map(([key, value]) => [
        key,
        value.trim(),
      ])
    );

    if (!data.company || !data.role || !data.applicationDate) {
      setError("Company, role and application date are required.");
      return;
    }

    if (data.jobUrl) {
      try {
        const url = new URL(data.jobUrl);

        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error("Invalid protocol");
        }
      } catch {
        setError("Enter a valid HTTP or HTTPS job URL.");
        return;
      }
    }

    const timestamp = new Date().toISOString();

    const applicationData = {
      ...data,
      id: application?.id ?? crypto.randomUUID(),
      createdAt: application?.createdAt ?? timestamp,
      updatedAt: timestamp,
    };

    dispatch(
      isEditing
        ? updateApplication(applicationData)
        : addApplication(applicationData)
    );
    toast.success(isEditing ? "Application updated" : "Application added");
    onClose();
  };

  return (
    <section className="panel space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">
            {isEditing ? "Edit Application" : "Add Application"}
          </h2>

          <p className="text-sm text-muted mt-1">
            Enter the details of your job application.
          </p>
        </div>

        <Button
          variant="ghost"
          size="sm"
          icon={X}
          onClick={onClose}
          aria-label="Close application form"
        />
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="application-company" className="form-label">
              Company *
            </label>

            <input
              id="application-company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="e.g. Microsoft"
              className="form-control"
              required
            />
          </div>

          <div>
            <label htmlFor="application-role" className="form-label">
              Job Role *
            </label>

            <input
              id="application-role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="e.g. Software Developer"
              className="form-control"
              required
            />
          </div>

          <div>
            <label htmlFor="application-date" className="form-label">
              Application Date *
            </label>

            <input
              id="application-date"
              name="applicationDate"
              type="date"
              value={formData.applicationDate}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div>
            <label htmlFor="application-status" className="form-label">
              Status
            </label>

            <select
              id="application-status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="form-control"
            >
              {APPLICATION_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="application-url" className="form-label">
              Job URL
            </label>

            <input
              id="application-url"
              name="jobUrl"
              type="url"
              value={formData.jobUrl}
              onChange={handleChange}
              placeholder="https://..."
              className="form-control"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="application-notes" className="form-label">
              Notes
            </label>

            <textarea
              id="application-notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Interview details, requirements or follow-up information..."
              rows={4}
              className="form-control resize-y"
            />
          </div>
        </div>

        {error && (
          <p role="alert" className="text-sm text-danger">
            {error}
          </p>
        )}

        <div className="flex flex-wrap justify-end gap-3 border-t border-line pt-4">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>

          <Button type="submit" icon={Save}>
            {isEditing ? "Save Changes" : "Add Application"}
          </Button>
        </div>
      </form>
    </section>
  );
}

export default ApplicationForm;
