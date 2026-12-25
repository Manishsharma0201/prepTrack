
import { useState } from "react";
import { useDispatch } from "react-redux";
import { X, Save } from "lucide-react";
import { toast } from "sonner";

import { addResource, updateResource } from "./learningSlice";
import Button from "../../components/common/Button";

function ResourceForm({ resource = null, onClose }) {
  const dispatch = useDispatch();
  const isEditing = Boolean(resource);

  const [formData, setFormData] = useState({
    title: resource?.title ?? "",
    category: resource?.category ?? "",
    resourceUrl: resource?.resourceUrl ?? "",
    progress: String(resource?.progress ?? 0),
    notes: resource?.notes ?? "",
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

    if (!data.title || !data.category) {
      setError("Resource title and category are required.");
      return;
    }

    const progress = Number(data.progress);

    if (
      data.progress === "" ||
      !Number.isInteger(progress) ||
      progress < 0 ||
      progress > 100
    ) {
      setError("Progress must be a whole number between 0 and 100.");
      return;
    }

    if (data.resourceUrl) {
      try {
        const url = new URL(data.resourceUrl);

        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error("Invalid protocol");
        }
      } catch {
        setError("Enter a valid HTTP or HTTPS resource URL.");
        return;
      }
    }

    const timestamp = new Date().toISOString();

    const resourceData = {
      ...data,
      progress,
      id: resource?.id ?? crypto.randomUUID(),
      createdAt: resource?.createdAt ?? timestamp,
      updatedAt: timestamp,
    };

    dispatch(
      isEditing
        ? updateResource(resourceData)
        : addResource(resourceData)
    );
    toast.success(isEditing ? "Resource updated" : "Resource added");
    onClose();
  };

  return (
    <section className="panel space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">
            {isEditing ? "Edit Resource" : "Add Resource"}
          </h2>

          <p className="text-sm text-muted mt-1">
            Enter the details of your learning resource.
          </p>
        </div>

        <Button
          variant="ghost"
          size="sm"
          icon={X}
          onClick={onClose}
          aria-label="Close resource form"
        />
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="resource-title" className="form-label">
              Resource Title *
            </label>

            <input
              id="resource-title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Java Programming Course"
              className="form-control"
              required
            />
          </div>

          <div>
            <label htmlFor="resource-category" className="form-label">
              Category *
            </label>

            <input
              id="resource-category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="e.g. Java, React, SQL"
              className="form-control"
              required
            />
          </div>

          <div>
            <label htmlFor="resource-url" className="form-label">
              Resource URL
            </label>

            <input
              id="resource-url"
              name="resourceUrl"
              type="url"
              value={formData.resourceUrl}
              onChange={handleChange}
              placeholder="https://..."
              className="form-control"
            />
          </div>

          <div>
            <label htmlFor="resource-progress" className="form-label">
              Progress (%) *
            </label>

            <input
              id="resource-progress"
              name="progress"
              type="number"
              min="0"
              max="100"
              step="1"
              value={formData.progress}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="resource-notes" className="form-label">
              Notes
            </label>

            <textarea
              id="resource-notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Important concepts, learning objectives or observations..."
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
            {isEditing ? "Save Changes" : "Add Resource"}
          </Button>
        </div>
      </form>
    </section>
  );
}

export default ResourceForm;
