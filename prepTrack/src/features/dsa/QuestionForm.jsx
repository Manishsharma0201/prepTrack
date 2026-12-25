import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addQuestion, updateQuestion } from "./dsaSlice";

function QuestionForm({ question = null, onClose }) {
  const dispatch = useDispatch();
  const isEditing = Boolean(question);

  const questions = useSelector((state) => state.dsa.questions);

  const uniqueTopics = [
    ...new Set(questions.map((question) => question.topic)),
  ];

  const [formData, setFormData] = useState({
    title: question?.title || "",
    platform: question?.platform || "",
    topic: question?.topic || "",
    difficulty: question?.difficulty || "",
    status: question?.status || "Not Started",
    problemUrl: question?.problemUrl || "",
    notes: question?.notes || "",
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

    const now = new Date().toISOString();

    if (isEditing) {
      dispatch(
        updateQuestion({
          id: question.id,
          ...formData,
          completedAt:
            formData.status === "Solved" ? question.completedAt || now : null,
            updatedAt: new Date().toISOString(),
        }),
      );
    } else {
      dispatch(
        addQuestion({
          id: crypto.randomUUID(),
          ...formData,
          createdAt: now,
          completedAt: formData.status === "Solved" ? now : null,
          updatedAt: new Date().toISOString(),
        }),
      );
    }

    onClose();
  };

  return (
    <form onSubmit={handleSubmit} autoComplete="off" className="space-y-4">
      <input
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Question title"
        required
      />

      <select name="platform" value={formData.platform} onChange={handleChange}>
        <option value="">Select Platform</option>
        <option value="LeetCode">LeetCode</option>
        <option value="GFG">GFG</option>
        <option value="CodeStudio">CodeStudio</option>
        <option value="Other">Other</option>
      </select>

      <input
        type="text"
        name="topic"
        list="topicOptions"
        value={formData.topic}
        onChange={handleChange}
        placeholder="Select or enter topic"
        required
      />

      <datalist id="topicOptions">
        {uniqueTopics.map((topic) => (
          <option key={topic} value={topic} />
        ))}
      </datalist>

      <select
        name="difficulty"
        value={formData.difficulty}
        onChange={handleChange}
      >
        <option value="">Select Difficulty</option>
        <option value="Easy">Easy</option>
        <option value="Medium">Medium</option>
        <option value="Hard">Hard</option>
      </select>

      <select name="status" value={formData.status} onChange={handleChange}>
        <option value="Not Started">Not Started</option>
        <option value="In Progress">In Progress</option>
        <option value="Solved">Solved</option>
      </select>

      <input
        name="problemUrl"
        type="url"
        value={formData.problemUrl}
        onChange={handleChange}
        placeholder="Problem URL (optional)"
      />

      <textarea
        name="notes"
        value={formData.notes}
        onChange={handleChange}
        placeholder="Notes (optional)"
      />

      <div className="flex gap-3">
        <button type="submit">
          {isEditing ? "Update Question" : "Add Question"}
        </button>

        <button type="button" onClick={onClose}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default QuestionForm;
