import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteQuestion, updateQuestionStatus } from "../features/dsa/dsaSlice";
import QuestionForm from "../features/dsa/QuestionForm";
import EmptyState from "../components/common/EmptyState";

function DSATracker() {
  const dispatch = useDispatch();
  const questions = useSelector((state) => state.dsa.questions);

  const [searchTerm, setSearchTerm] = useState("");
  const [topicFilter, setTopicFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);

  const topics = [
    ...new Set(questions.map((question) => question.topic)),
  ].filter(Boolean);

  const filteredQuestions = questions.filter((question) => {
    const matchesSearch = question.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesTopic =
      topicFilter === "All" || question.topic === topicFilter;

    const matchesDifficulty =
      difficultyFilter === "All" || question.difficulty === difficultyFilter;

    const matchesStatus =
      statusFilter === "All" || question.status === statusFilter;

    return matchesSearch && matchesTopic && matchesDifficulty && matchesStatus;
  });

  const handleAdd = () => {
    setEditingQuestion(null);
    setShowForm(true);
  };

  const handleEdit = (question) => {
    setEditingQuestion(question);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this question?")) {
      dispatch(deleteQuestion(id));
    }
  };

  const handleClose = () => {
    setShowForm(false);
    setEditingQuestion(null);
  };

  const handleStatusChange = (id, status) => {
  const question = questions.find((q) => q.id === id);

  dispatch(
    updateQuestionStatus({
      id,
      status,
      completedAt:
        status === "Solved"
          ? question.completedAt || new Date().toISOString()
          : null,
      updatedAt: new Date().toISOString(),
    })
  );
};

  const handleClear = () => {
    setDifficultyFilter("All");
    setStatusFilter("All");
    setTopicFilter("All");
    setSearchTerm("")
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">DSA Tracker</h1>

        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Add Question
        </button>
      </div>

      {showForm && (
        <QuestionForm
          key={editingQuestion?.id ?? "new"}
          question={editingQuestion}
          onClose={handleClose}
        />
      )}

      {/* Search and filters */}
      <div className="flex flex-wrap gap-3">
        <input
          value={searchTerm}
          type="text"
          placeholder="Search questions..."
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-2 rounded"
        />

        <select
          value={topicFilter}
          onChange={(e) => setTopicFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="All">All Topics</option>
          {topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>

        <select
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="All">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="All">All Statuses</option>
          <option value="Not Started">Not Started</option>
          <option value="In Progress">In Progress</option>
          <option value="Solved">Solved</option>
        </select>

        <button onClick={handleClear} className="border-2 border-red-500 p-1 ">
          Clear Filters
        </button>
      </div>

      {/* Question list */}
      {questions.length === 0 ? (
        <EmptyState
          title="No questions added yet"
          description="Add your first DSA question to start tracking."
        />
      ) : // <p>No questions added yet.</p>
      filteredQuestions.length === 0 ? (
        <EmptyState
          title="No questions matched"
          description="No questions found matching with filters."
        />
      ) : (
        // <p>No matching questions found.</p>
        <div className="space-y-4">
          {filteredQuestions.map((question) => (
            <div key={question.id} className="border rounded-lg p-4 space-y-2">
              <h2 className="font-semibold">{question.title}</h2>

              <p>Platform: {question.platform}</p>
              <p>Topic: {question.topic}</p>
              <p>Difficulty: {question.difficulty}</p>

              <div className="flex gap-2 items-center">
                <span>Status:</span>

                <select
                  value={question.status}
                  onChange={(e) =>
                    handleStatusChange(question.id, e.target.value)
                  }
                  className="border p-1 rounded"
                >
                  <option value="Not Started">Not Started</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Solved">Solved</option>
                </select>
              </div>

              {question.problemUrl && (
                <a
                  href={question.problemUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  Open Problem
                </a>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => handleEdit(question)}
                  className="text-blue-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(question.id)}
                  className="text-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DSATracker;
