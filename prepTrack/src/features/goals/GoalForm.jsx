
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addGoal, updateGoal } from "./goalsSlice";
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

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) return;

    const now = new Date().toISOString();

    const data = {
      ...formData,
      title: formData.title.trim(),
      updatedAt: now,
    };

    if (isEditing) {
      dispatch(
        updateGoal({
          id: goal.id,
          ...data,
        })
      );
    } else {
      dispatch(
        addGoal({
          id: crypto.randomUUID(),
          ...data,
          completed: false,
          completedAt: null,
          createdAt: now,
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
        placeholder="Goal title"
        required
      />

      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Goal description (optional)"
      />

      <div>
        <label htmlFor="targetDate">Target date</label>

        <input
          id="targetDate"
          name="targetDate"
          type="date"
          value={formData.targetDate}
          onChange={handleChange}
          required
        />
      </div>

      <select
        name="priority"
        value={formData.priority}
        onChange={handleChange}
      >
        <option value="Low">Low Priority</option>
        <option value="Medium">Medium Priority</option>
        <option value="High">High Priority</option>
      </select>

      <div className="flex gap-3">
        <button type="submit">
          {isEditing ? "Update Goal" : "Add Goal"}
        </button>

        <button type="button" onClick={onClose}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default GoalForm;
