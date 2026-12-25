
import { useState } from "react";
import { useDispatch } from "react-redux";
import { X, Save } from "lucide-react";
import { toast } from "sonner";

import { addGoal, updateGoal } from "./goalsSlice";
import Button from "../../components/common/Button";
import { getTodayDate } from "../../utils/dateUtils";

function GoalForm({ goal = null, onClose }) {
  const dispatch = useDispatch();
  const isEditing = Boolean(goal);

  const [formData, setFormData] = useState({
    title: goal?.title ?? "",
    description: goal?.description ?? "",
    targetDate: goal?.targetDate ?? getTodayDate(),
    priority: goal?.priority ?? "Medium",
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

    const title = formData.title.trim();

    if (!title || !formData.targetDate) {
      setError("Goal title and target date are required.");
      return;
    }

    const timestamp = new Date().toISOString();

    const goalData = {
      ...formData,
      title,
      description: formData.description.trim(),
      id: goal?.id ?? crypto.randomUUID(),
      completed: goal?.completed ?? false,
      completedAt: goal?.completedAt ?? null,
      createdAt: goal?.createdAt ?? timestamp,
      updatedAt: timestamp,
    };

    dispatch(
      isEditing
        ? updateGoal(goalData)
        : addGoal(goalData)
    );
    toast.success(isEditing ? "Goal updated" : "Goal added");
    onClose();
  };

  return (
    <section className="panel space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">
            {isEditing ? "Edit Goal" : "Add Goal"}
          </h2>

          <p className="text-sm text-muted mt-1">
            Define a milestone for your preparation.
          </p>
        </div>

        <Button
          variant="ghost"
          size="sm"
          icon={X}
          onClick={onClose}
          aria-label="Close goal form"
        />
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label htmlFor="goal-title" className="form-label">
              Goal Title *
            </label>

            <input
              id="goal-title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Solve 50 DSA problems"
              className="form-control"
              required
            />
          </div>

          <div>
            <label htmlFor="goal-date" className="form-label">
              Target Date *
            </label>

            <input
              id="goal-date"
              name="targetDate"
              type="date"
              value={formData.targetDate}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div>
            <label htmlFor="goal-priority" className="form-label">
              Priority
            </label>

            <select
              id="goal-priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="form-control"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="goal-description" className="form-label">
              Description
            </label>

            <textarea
              id="goal-description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe what you want to achieve..."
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
            {isEditing ? "Save Changes" : "Add Goal"}
          </Button>
        </div>
      </form>
    </section>
  );
}

export default GoalForm;
