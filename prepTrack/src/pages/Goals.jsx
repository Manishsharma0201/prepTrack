import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  Plus,
  Target,
  CheckCircle2,
  Clock,
  AlertCircle,
  CalendarDays,
  SearchX,
  Undo2,
  Check,
} from "lucide-react";

import { deleteGoal, toggleGoal } from "../features/goals/goalsSlice";

import { selectGoals, selectGoalStats } from "../features/goals/goalSelectors";

import { getTodayDate, formatDate, getDaysRemaining } from "../utils/dateUtils";

import { toast } from "sonner";
import ConfirmDialog from "../components/common/ConfirmDialog";
import useConfirm from "../hooks/useConfirm";
import GoalForm from "../features/goals/GoalForm";
import PageTitle from "../components/common/PageTitle";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import StatusBadge from "../components/common/StatusBadge";
import FilterBar from "../components/common/FilterBar";
import FilterSelect from "../components/common/FilterSelect";
import CardActions from "../components/common/CardActions";
import StatCard from "../components/dashboard/StatCard";

const priorities = ["Low", "Medium", "High"];
const statuses = ["Pending", "Completed", "Overdue"];

const getGoalStatus = (goal, today) => {
  if (goal.completed) return "Completed";
  if (goal.targetDate < today) return "Overdue";
  return "Pending";
};

function Goals() {
  const dispatch = useDispatch();
  const today = getTodayDate();

  const goals = useSelector(selectGoals);

  const stats = useSelector((state) => selectGoalStats(state, today));

  const { confirm, dialogProps } = useConfirm();

  const [showForm, setShowForm] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("nearest");

  const filteredGoals = goals
    .filter((goal) => {
      const search = searchTerm.trim().toLowerCase();

      return (
        goal.title.toLowerCase().includes(search) &&
        (priorityFilter === "All" || goal.priority === priorityFilter) &&
        (statusFilter === "All" || getGoalStatus(goal, today) === statusFilter)
      );
    })
    .sort((a, b) =>
      sortOrder === "nearest"
        ? a.targetDate.localeCompare(b.targetDate)
        : b.targetDate.localeCompare(a.targetDate),
    );

  const clearFilters = () => {
    setSearchTerm("");
    setPriorityFilter("All");
    setStatusFilter("All");
    setSortOrder("nearest");
  };

  const handleAdd = () => {
    setEditingGoal(null);
    setShowForm(true);
  };

  const handleEdit = (goal) => {
    setEditingGoal(goal);
    setShowForm(true);
  };

  const handleClose = () => {
    setShowForm(false);
    setEditingGoal(null);
  };

  const handleDelete = (id) => {
    confirm({
      title: "Delete Goal?",
      description: "This preparation goal will be permanently deleted.",
      onConfirm: () => {
        dispatch(deleteGoal(id));
        toast.success("Goal deleted successfully");
      },
    });
  };

  const handleToggle = (id) => {
    const goal = goals.find((item) => item.id === id);

    if (!goal) return;

    dispatch(
      toggleGoal({
        id,
        timestamp: new Date().toISOString(),
      }),
    );

    toast.success(
      goal.completed ? "Goal marked as pending" : "Goal completed!",
    );
  };

  return (
    <div className="space-y-6">
      <ConfirmDialog {...dialogProps} />
      <PageTitle
        title="Goals"
        description="Set preparation milestones, manage deadlines and stay consistent."
      >
        <Button icon={Plus} onClick={handleAdd}>
          Add Goal
        </Button>
      </PageTitle>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Goals"
          value={stats.total}
          icon={Target}
          variant="indigo"
        />

        <StatCard
          title="Completed"
          value={stats.completed}
          icon={CheckCircle2}
          variant="green"
        />

        <StatCard
          title="Pending"
          value={stats.pending}
          icon={Clock}
          variant="blue"
        />

        <StatCard
          title="Overdue"
          value={stats.overdue}
          icon={AlertCircle}
          variant="amber"
        />
      </div>

      {showForm && (
        <GoalForm
          key={editingGoal?.id ?? "new"}
          goal={editingGoal}
          onClose={handleClose}
        />
      )}

      <FilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        placeholder="Search goals..."
        onClear={clearFilters}
      >
        <FilterSelect
          label="Priority"
          value={priorityFilter}
          onChange={setPriorityFilter}
          options={[
            { value: "All", label: "All Priorities" },
            ...priorities.map((priority) => ({
              value: priority,
              label: priority,
            })),
          ]}
        />

        <FilterSelect
          label="Goal status"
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

        <FilterSelect
          label="Sort deadlines"
          value={sortOrder}
          onChange={setSortOrder}
          options={[
            { value: "nearest", label: "Nearest Deadline" },
            { value: "farthest", label: "Farthest Deadline" },
          ]}
        />
      </FilterBar>

      <p className="text-sm text-muted">
        Showing {filteredGoals.length} of {goals.length} goals
      </p>

      {goals.length === 0 ? (
        <div className="panel">
          <EmptyState
            icon={Target}
            title="No goals yet"
            description="Create your first preparation goal and start working towards it."
          >
            <Button icon={Plus} onClick={handleAdd}>
              Add Goal
            </Button>
          </EmptyState>
        </div>
      ) : filteredGoals.length === 0 ? (
        <div className="panel">
          <EmptyState
            icon={SearchX}
            title="No matching goals"
            description="Try changing your search or filters."
          >
            <Button variant="secondary" onClick={clearFilters}>
              Clear Filters
            </Button>
          </EmptyState>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {filteredGoals.map((goal) => {
            const status = getGoalStatus(goal, today);
            const days = getDaysRemaining(goal.targetDate);

            const deadlineLabel = goal.completed
              ? "Completed"
              : days === 0
                ? "Due today"
                : days < 0
                  ? `${Math.abs(days)}d overdue`
                  : `${days}d remaining`;

            return (
              <article
                key={goal.id}
                className="panel min-w-0 flex flex-col gap-4 transition-shadow hover:shadow-md"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`rounded-xl p-3 shrink-0 ${
                      goal.completed
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                        : "bg-primary-light text-primary"
                    }`}
                  >
                    {goal.completed ? (
                      <CheckCircle2 size={22} />
                    ) : (
                      <Target size={22} />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h2
                      className={`font-semibold wrap-break-word ${
                        goal.completed ? "line-through text-muted" : ""
                      }`}
                    >
                      {goal.title}
                    </h2>

                    <p className="text-xs text-muted mt-1">
                      Preparation milestone
                    </p>
                  </div>

                  <CardActions
                    onEdit={() => handleEdit(goal)}
                    onDelete={() => handleDelete(goal.id)}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={status} />
                  <StatusBadge status={goal.priority} />
                </div>

                {goal.description && (
                  <p className="text-sm text-muted whitespace-pre-wrap wrap-break-word">
                    {goal.description}
                  </p>
                )}

                <div className="mt-auto border-t border-line pt-4 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-sm text-muted">
                      <CalendarDays size={16} />
                      {formatDate(goal.targetDate)}
                    </span>

                    <span
                      className={`text-xs font-medium ${
                        status === "Overdue"
                          ? "text-danger"
                          : goal.completed
                            ? "text-success"
                            : "text-muted"
                      }`}
                    >
                      {deadlineLabel}
                    </span>
                  </div>

                  <Button
                    variant={goal.completed ? "secondary" : "primary"}
                    icon={goal.completed ? Undo2 : Check}
                    onClick={() => handleToggle(goal.id)}
                    className="w-full"
                  >
                    {goal.completed ? "Mark as Pending" : "Mark as Completed"}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Goals;
