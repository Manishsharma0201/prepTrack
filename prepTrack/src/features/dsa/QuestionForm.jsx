
import { useState } from "react";
import { useDispatch } from "react-redux";
import { X, Save } from "lucide-react";
import { toast } from "sonner";

import { addQuestion, updateQuestion } from "./dsaSlice";
import Button from "../../components/common/Button";

function QuestionForm({ question = null, onClose }) {
  const dispatch = useDispatch();
  const isEditing = Boolean(question);

  const [formData, setFormData] = useState({
    title: question?.title ?? "",
    platform: question?.platform ?? "",
    topic: question?.topic ?? "",
    difficulty: question?.difficulty ?? "",
    status: question?.status ?? "Not Started",
    problemUrl: question?.problemUrl ?? "",
    notes: question?.notes ?? "",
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

    if (!data.title || !data.topic) {
      setError("Question title and topic are required.");
      return;
    }

    if (data.problemUrl) {
      try {
        const url = new URL(data.problemUrl);

        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error("Invalid protocol");
        }
      } catch {
        setError("Enter a valid HTTP or HTTPS problem URL.");
        return;
      }
    }

    const timestamp = new Date().toISOString();

    const questionData = {
      ...data,
      id: question?.id ?? crypto.randomUUID(),
      createdAt: question?.createdAt ?? timestamp,
      updatedAt: timestamp,
      completedAt:
        data.status === "Solved"
          ? question?.completedAt ?? timestamp
          : null,
    };

    dispatch(
      isEditing
        ? updateQuestion(questionData)
        : addQuestion(questionData)
    );
    toast.success(isEditing ? "Question updated" : "Question added");
    onClose();
  };

  return (
    <section className="panel space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">
            {isEditing ? "Edit Question" : "Add Question"}
          </h2>

          <p className="text-sm text-muted mt-1">
            Enter the details of your DSA problem.
          </p>
        </div>

        <Button
          variant="ghost"
          size="sm"
          icon={X}
          onClick={onClose}
          aria-label="Close question form"
        />
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="question-title" className="form-label">
              Question Title *
            </label>

            <input
              id="question-title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Two Sum"
              className="form-control"
              required
            />
          </div>

          <div>
            <label htmlFor="question-platform" className="form-label">
              Platform
            </label>

            <input
              id="question-platform"
              name="platform"
              value={formData.platform}
              onChange={handleChange}
              placeholder="e.g. LeetCode"
              className="form-control"
            />
          </div>

          <div>
            <label htmlFor="question-topic" className="form-label">
              Topic *
            </label>

            <input
              id="question-topic"
              name="topic"
              value={formData.topic}
              onChange={handleChange}
              placeholder="e.g. Arrays"
              className="form-control"
              required
            />
          </div>

          <div>
            <label htmlFor="question-difficulty" className="form-label">
              Difficulty
            </label>

            <select
              id="question-difficulty"
              name="difficulty"
              value={formData.difficulty}
              onChange={handleChange}
              className="form-control"
            >
              <option value="">Select difficulty</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <div>
            <label htmlFor="question-status" className="form-label">
              Status
            </label>

            <select
              id="question-status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="form-control"
            >
              <option value="Not Started">Not Started</option>
              <option value="In Progress">In Progress</option>
              <option value="Solved">Solved</option>
            </select>
          </div>

          <div>
            <label htmlFor="question-url" className="form-label">
              Problem URL
            </label>

            <input
              id="question-url"
              name="problemUrl"
              type="url"
              value={formData.problemUrl}
              onChange={handleChange}
              placeholder="https://..."
              className="form-control"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="question-notes" className="form-label">
              Notes
            </label>

            <textarea
              id="question-notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Approach, observations or important concepts..."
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
            {isEditing ? "Save Changes" : "Add Question"}
          </Button>
        </div>
      </form>
    </section>
  );
}

export default QuestionForm;
