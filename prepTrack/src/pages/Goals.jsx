
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  deleteGoal,
  toggleGoal,
} from "../features/goals/goalsSlice";
import GoalForm from "../features/goals/GoalForm";
import EmptyState from "../components/common/EmptyState";
import {
  formatDate,
  isOverdue,
  getDaysRemaining,
} from "../utils/dateUtils";

function Goals() {
  const dispatch = useDispatch();
  const goals = useSelector((state) => state.goals.goals);

  const [showForm, setShowForm] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("nearest");

  const getStatus = (goal) => {
    if (goal.completed) return "Completed";

    if (isOverdue(goal.targetDate, goal.completed)) {
      return "Overdue";
    }

    return "Pending";
  };

  const getDeadlineLabel = (goal) => {
    if (goal.completed) return "Completed";

    const days = getDaysRemaining(goal.targetDate);

    if (days < 0) {
      return `${Math.abs(days)} day(s) overdue`;
    }

    if (days === 0) return "Due today";

    return `${days} day(s) remaining`;
  };

  const filteredGoals = goals
    .filter((goal) => {
      const matchesSearch = goal.title
        .toLowerCase()
        .includes(searchTerm.trim().toLowerCase());

      const matchesPriority =
        priorityFilter === "All" ||
        goal.priority === priorityFilter;

      const matchesStatus =
        statusFilter === "All" ||
        getStatus(goal) === statusFilter;

      return matchesSearch && matchesPriority && matchesStatus;
    })
    .sort((a, b) =>
      sortOrder === "nearest"
        ? a.targetDate.localeCompare(b.targetDate)
        : b.targetDate.localeCompare(a.targetDate)
    );

  const stats = [
    { label: "Total Goals", value: goals.length },
    {
      label: "Completed",
      value: goals.filter((goal) => goal.completed).length,
    },
    {
      label: "Pending",
      value: goals.filter(
        (goal) => getStatus(goal) === "Pending"
      ).length,
    },
    {
      label: "Overdue",
      value: goals.filter(
        (goal) => getStatus(goal) === "Overdue"
      ).length,
    },
  ];

  const handleClear = () => {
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
    if (window.confirm("Delete this goal?")) {
      dispatch(deleteGoal(id));
    }
  };

  const handleToggle = (id) => {
    dispatch(
      toggleGoal({
        id,
        timestamp: new Date().toISOString(),
      })
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-3">
        <h1 className="text-2xl font-bold">Goals Tracker</h1>

        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Add Goal
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="border rounded-lg p-4">
            <p className="text-sm text-gray-500">{stat.label}</p>
            <p className="text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {showForm && (
        <GoalForm
          key={editingGoal?.id ?? "new"}
          goal={editingGoal}
          onClose={handleClose}
        />
      )}

      {/* Search and filters */}
      <div className="flex flex-wrap gap-3">
        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search goals..."
          className="border p-2 rounded"
        />

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="All">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
          <option value="Overdue">Overdue</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="nearest">Nearest Deadline</option>
          <option value="farthest">Farthest Deadline</option>
        </select>

        <button
          onClick={handleClear}
          className="border-2 border-red-500 p-1 rounded"
        >
          Clear Filters
        </button>
      </div>

      {/* Goals list */}
      {goals.length === 0 ? (
        <EmptyState
          title="No goals added yet"
          description="Set your first preparation goal."
        />
      ) : filteredGoals.length === 0 ? (
        <EmptyState
          title="No matching goals"
          description="Try changing your search or filters."
        />
      ) : (
        <div className="grid gap-4">
          {filteredGoals.map((goal) => (
            <div
              key={goal.id}
              className="border rounded-lg p-4 space-y-3"
            >
              <h2
                className={`font-semibold ${
                  goal.completed ? "line-through text-gray-500" : ""
                }`}
              >
                {goal.title}
              </h2>

              {goal.description && <p>{goal.description}</p>}

              <p>Priority: {goal.priority}</p>
              <p>Deadline: {formatDate(goal.targetDate)}</p>
              <p>Status: {getStatus(goal)}</p>

              <p
                className={
                  getStatus(goal) === "Overdue"
                    ? "text-red-600"
                    : "text-gray-500"
                }
              >
                {getDeadlineLabel(goal)}
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleToggle(goal.id)}
                  className="text-green-600"
                >
                  {goal.completed
                    ? "Mark Pending"
                    : "Mark Completed"}
                </button>

                <button
                  onClick={() => handleEdit(goal)}
                  className="text-blue-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(goal.id)}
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

export default Goals;
