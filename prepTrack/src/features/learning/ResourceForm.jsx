
import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  addResource,
  updateResource,
} from "./learningSlice";

function ResourceForm({ resource = null, onClose }) {
  const dispatch = useDispatch();
  const isEditing = Boolean(resource);

  const [formData, setFormData] = useState({
    title: resource?.title || "",
    category: resource?.category || "",
    resourceUrl: resource?.resourceUrl || "",
    progress: resource?.progress ?? 0,
    notes: resource?.notes || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "progress" ? Number(value)  : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const progress = formData.progress;
    const now = new Date().toISOString();

    if (progress < 0 || progress > 100 || !Number.isFinite(progress)) {
      return;
    }

    if (isEditing) {
      dispatch(
        updateResource({
          id: resource.id,
          ...formData,
          progress,
          updatedAt: now,
        })
      );
    } else {
      dispatch(
        addResource({
          id: crypto.randomUUID(),
          ...formData,
          progress,
          createdAt: now,
          updatedAt: now,
        })
      );
    }

    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Resource title"
        required
      />

      <input
        name="category"
        value={formData.category}
        onChange={handleChange}
        placeholder="Category (React, Java, SQL...)"
        required
      />

      <input
        name="resourceUrl"
        type="url"
        value={formData.resourceUrl}
        onChange={handleChange}
        placeholder="Resource URL (optional)"
      />

      <div>
        <label>Progress (%)</label>
        <input
          name="progress"
          type="number"
          min="0"
          max="100"
          step="1"
          value={formData.progress}
          onChange={handleChange}
          required
        />
      </div>

      <textarea
        name="notes"
        value={formData.notes}
        onChange={handleChange}
        placeholder="Notes (optional)"
      />

      <div className="flex gap-3">
        <button type="submit">
          {isEditing ? "Update Resource" : "Add Resource"}
        </button>

        <button type="button" onClick={onClose}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default ResourceForm;
