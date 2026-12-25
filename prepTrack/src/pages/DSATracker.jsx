import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  Plus,
  Code2,
  CheckCircle2,
  Clock,
  Circle,
  ExternalLink,
  SearchX,
} from "lucide-react";

import { deleteQuestion, updateQuestionStatus } from "../features/dsa/dsaSlice";

import { selectQuestions, selectDSAStats } from "../features/dsa/dsaSelectors";

import QuestionForm from "../features/dsa/QuestionForm";

import { toast } from "sonner";
import ConfirmDialog from "../components/common/ConfirmDialog";
import useConfirm from "../hooks/useConfirm";
import PageTitle from "../components/common/PageTitle";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import StatusBadge from "../components/common/StatusBadge";
import FilterBar from "../components/common/FilterBar";
import FilterSelect from "../components/common/FilterSelect";
import CardActions from "../components/common/CardActions";
import StatCard from "../components/dashboard/StatCard";

const statuses = ["Not Started", "In Progress", "Solved"];
const difficulties = ["Easy", "Medium", "Hard"];

function DSATracker() {
  const dispatch = useDispatch();

  const { confirm, dialogProps } = useConfirm();

  const questions = useSelector(selectQuestions);
  const stats = useSelector(selectDSAStats);

  const [showForm, setShowForm] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [topicFilter, setTopicFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const topics = [
    ...new Set(questions.map((question) => question.topic).filter(Boolean)),
  ].sort();

  const filteredQuestions = questions.filter((question) => {
    const search = searchTerm.trim().toLowerCase();

    const matchesSearch = [
      question.title,
      question.topic,
      question.platform,
    ].some((value) => (value ?? "").toLowerCase().includes(search));

    return (
      matchesSearch &&
      (topicFilter === "All" || question.topic === topicFilter) &&
      (difficultyFilter === "All" ||
        question.difficulty === difficultyFilter) &&
      (statusFilter === "All" || question.status === statusFilter)
    );
  });

  const clearFilters = () => {
    setSearchTerm("");
    setTopicFilter("All");
    setDifficultyFilter("All");
    setStatusFilter("All");
  };

  const handleAdd = () => {
    setEditingQuestion(null);
    setShowForm(true);
  };

  const handleEdit = (question) => {
    setEditingQuestion(question);
    setShowForm(true);
  };

  const handleClose = () => {
    setShowForm(false);
    setEditingQuestion(null);
  };

  const handleDelete = (id) => {
    confirm({
      title: "Delete Question?",
      description:
        "This question and its preparation progress will be permanently deleted.",
      onConfirm: () => {
        dispatch(deleteQuestion(id));
        toast.success("Question deleted successfully");
      },
    });
  };

  const handleStatusChange = (question, status) => {
    const timestamp = new Date().toISOString();

    dispatch(
      updateQuestionStatus({
        id: question.id,
        status,
        completedAt:
          status === "Solved" ? (question.completedAt ?? timestamp) : null,
        updatedAt: timestamp,
      }),
    );
    toast.success(
      status === "Solved"
        ? "Question marked as solved!"
        : "Question status updated",
    );
  };

  return (
    <div className="space-y-6">
      <ConfirmDialog {...dialogProps} />
      <PageTitle
        title="DSA Tracker"
        description="Organize problems and track your problem-solving progress."
      >
        <Button icon={Plus} onClick={handleAdd}>
          Add Question
        </Button>
      </PageTitle>

      {/* Summary statistics */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Questions"
          value={stats.total}
          icon={Code2}
          variant="indigo"
        />

        <StatCard
          title="Solved"
          value={stats.solved}
          icon={CheckCircle2}
          variant="green"
        />

        <StatCard
          title="In Progress"
          value={stats.inProgress}
          icon={Clock}
          variant="blue"
        />

        <StatCard
          title="Not Started"
          value={stats.notStarted}
          icon={Circle}
          variant="amber"
        />
      </div>

      {/* Question form */}
      {showForm && (
        <QuestionForm
          key={editingQuestion?.id ?? "new"}
          question={editingQuestion}
          onClose={handleClose}
        />
      )}

      {/* Filters */}
      <FilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        placeholder="Search questions..."
        onClear={clearFilters}
      >
        <FilterSelect
          label="Topic"
          value={topicFilter}
          onChange={setTopicFilter}
          options={[
            { value: "All", label: "All Topics" },
            ...topics.map((topic) => ({
              value: topic,
              label: topic,
            })),
          ]}
        />

        <FilterSelect
          label="Difficulty"
          value={difficultyFilter}
          onChange={setDifficultyFilter}
          options={[
            { value: "All", label: "All Difficulties" },
            ...difficulties.map((difficulty) => ({
              value: difficulty,
              label: difficulty,
            })),
          ]}
        />

        <FilterSelect
          label="Status"
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { value: "All", label: "All Statuses" },
            ...statuses.map((status) => ({
              value: status,
              label: status,
            })),
          ]}
        />
      </FilterBar>

      <p className="text-sm text-muted">
        Showing {filteredQuestions.length} of {questions.length} questions
      </p>

      {/* Question list */}
      {questions.length === 0 ? (
        <div className="panel">
          <EmptyState
            icon={Code2}
            title="No questions added yet"
            description="Add your first DSA problem to start tracking your progress."
          >
            <Button icon={Plus} onClick={handleAdd}>
              Add Question
            </Button>
          </EmptyState>
        </div>
      ) : filteredQuestions.length === 0 ? (
        <div className="panel">
          <EmptyState
            icon={SearchX}
            title="No matching questions"
            description="Try changing your search or filters."
          >
            <Button variant="secondary" onClick={clearFilters}>
              Clear Filters
            </Button>
          </EmptyState>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredQuestions.map((question) => (
            <article
              key={question.id}
              className="panel space-y-4 transition-shadow hover:shadow-md"
            >
              <div className="flex justify-between items-start gap-3">
                <div className="min-w-0">
                  <h2 className="font-semibold wrap-break-word">
                    {question.title}
                  </h2>

                  <p className="text-sm text-muted mt-1 wrap-break-word">
                    {[question.platform, question.topic]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>

                <CardActions
                  onEdit={() => handleEdit(question)}
                  onDelete={() => handleDelete(question.id)}
                />
              </div>

              {question.notes && (
                <p className="text-sm text-muted whitespace-pre-wrap wrap-break-word">
                  {question.notes}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <StatusBadge status={question.difficulty || "Unspecified"} />

                {question.problemUrl && (
                  <a
                    href={question.problemUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5
                      text-sm font-medium text-primary hover:underline"
                  >
                    Solve Problem
                    <ExternalLink size={14} />
                  </a>
                )}

                <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
                  <StatusBadge status={question.status} />

                  <select
                    value={question.status}
                    onChange={(e) =>
                      handleStatusChange(question, e.target.value)
                    }
                    aria-label={`Change status of ${question.title}`}
                    className="form-control sm:w-auto"
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default DSATracker;
