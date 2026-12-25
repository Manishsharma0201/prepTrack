
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  Plus,
  BookOpen,
  CheckCircle2,
  Clock,
  TrendingUp,
  ExternalLink,
  SearchX,
} from "lucide-react";

import {
  deleteResource,
  updateProgress,
} from "../features/learning/learningSlice";

import {
  selectResources,
  selectLearningStats,
} from "../features/learning/learningSelectors";

import { toast } from "sonner";
import ConfirmDialog from "../components/common/ConfirmDialog";
import useConfirm from "../hooks/useConfirm";
import ResourceForm from "../features/learning/ResourceForm";
import PageTitle from "../components/common/PageTitle";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import StatusBadge from "../components/common/StatusBadge";
import FilterBar from "../components/common/FilterBar";
import FilterSelect from "../components/common/FilterSelect";
import CardActions from "../components/common/CardActions";
import StatCard from "../components/dashboard/StatCard";

const statuses = ["Not Started", "In Progress", "Completed"];

const getStatus = (progress) => {
  if (progress === 100) return "Completed";
  if (progress === 0) return "Not Started";
  return "In Progress";
};

function LearningTracker() {
  const dispatch = useDispatch();

  
  const resources = useSelector(selectResources);
  const stats = useSelector(selectLearningStats);
  
  const { confirm, dialogProps } = useConfirm();

  const [showForm, setShowForm] = useState(false);
  const [editingResource, setEditingResource] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [progressValues, setProgressValues] = useState({});

  const categories = [...new Set(
    resources.map((resource) => resource.category).filter(Boolean)
  )].sort();

  const filteredResources = resources.filter((resource) => {
    const search = searchTerm.trim().toLowerCase();

    const matchesSearch = [resource.title, resource.category].some(
      (value) => (value ?? "").toLowerCase().includes(search)
    );

    return (
      matchesSearch &&
      (categoryFilter === "All" ||
        resource.category === categoryFilter) &&
      (statusFilter === "All" ||
        getStatus(resource.progress) === statusFilter)
    );
  });

  const clearFilters = () => {
    setSearchTerm("");
    setCategoryFilter("All");
    setStatusFilter("All");
  };

  const handleAdd = () => {
    setEditingResource(null);
    setShowForm(true);
  };

  const handleEdit = (resource) => {
    setEditingResource(resource);
    setShowForm(true);
  };

  const handleClose = () => {
    setShowForm(false);
    setEditingResource(null);
  };

  const handleDelete = (id) => {
  confirm({
    title: "Delete Resource?",
    description: "This resource and its learning progress will be permanently deleted.",
    onConfirm: () => {
      dispatch(deleteResource(id));
      toast.success("Resource deleted successfully");
    },
  });
};

  const handleProgressChange = (id, value) => {
    setProgressValues((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleProgressBlur = (resource) => {
  const value = progressValues[resource.id];

  if (value === undefined) return;

  const progress = Number(value);

  const isValid =
    value.trim() !== "" &&
    Number.isInteger(progress) &&
    progress >= 0 &&
    progress <= 100;

  if (!isValid) {
    toast.error("Enter a whole number between 0 and 100.");
  } else if (progress !== resource.progress) {
    dispatch(
      updateProgress({
        id: resource.id,
        progress,
        updatedAt: new Date().toISOString(),
      })
    );

    toast.success(
      progress === 100
        ? "Learning resource completed!"
        : `Progress updated to ${progress}%`
    );
  }

  setProgressValues((prev) => {
    const updated = { ...prev };
    delete updated[resource.id];
    return updated;
  });
};

  return (
    
    <div className="space-y-6">
      <ConfirmDialog {...dialogProps} />
      <PageTitle
        title="Learning Tracker"
        description="Organize your learning resources and monitor your progress."
      >
        <Button icon={Plus} onClick={handleAdd}>
          Add Resource
        </Button>
      </PageTitle>

      {/* Summary statistics */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Resources"
          value={stats.total}
          icon={BookOpen}
          variant="indigo"
        />

        <StatCard
          title="Completed"
          value={stats.completed}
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
          title="Average Progress"
          value={`${stats.averageProgress}%`}
          icon={TrendingUp}
          variant="amber"
        />
      </div>

      {showForm && (
        <ResourceForm
          key={editingResource?.id ?? "new"}
          resource={editingResource}
          onClose={handleClose}
        />
      )}

      {/* Filters */}
      <FilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        placeholder="Search resources..."
        onClear={clearFilters}
      >
        <FilterSelect
          label="Category"
          value={categoryFilter}
          onChange={setCategoryFilter}
          options={[
            { value: "All", label: "All Categories" },
            ...categories.map((category) => ({
              value: category,
              label: category,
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
        Showing {filteredResources.length} of {resources.length} resources
      </p>

      {/* Resource list */}
      {resources.length === 0 ? (
        <div className="panel">
          <EmptyState
            icon={BookOpen}
            title="No learning resources yet"
            description="Add courses, tutorials or study materials to track your learning."
          >
            <Button icon={Plus} onClick={handleAdd}>
              Add Resource
            </Button>
          </EmptyState>
        </div>
      ) : filteredResources.length === 0 ? (
        <div className="panel">
          <EmptyState
            icon={SearchX}
            title="No matching resources"
            description="Try changing your search or filters."
          >
            <Button variant="secondary" onClick={clearFilters}>
              Clear Filters
            </Button>
          </EmptyState>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {filteredResources.map((resource) => (
            <article
              key={resource.id}
              className="panel min-w-0 flex flex-col gap-4
                transition-shadow hover:shadow-md"
            >
              <div className="flex justify-between items-start gap-3">
                <div className="min-w-0">
                  <h2 className="font-semibold wrap-break-word">
                    {resource.title}
                  </h2>

                  <p className="text-sm text-muted mt-1 wrap-break-word">
                    {resource.category}
                  </p>
                </div>

                <CardActions
                  onEdit={() => handleEdit(resource)}
                  onDelete={() => handleDelete(resource.id)}
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <StatusBadge status={getStatus(resource.progress)} />

                {resource.resourceUrl && (
                  <a
                    href={resource.resourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5
                      text-sm font-medium text-primary hover:underline"
                  >
                    Open Resource
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>

              {resource.notes && (
                <p className="text-sm text-muted whitespace-pre-wrap wrap-break-word">
                  {resource.notes}
                </p>
              )}

              {/* Progress */}
              <div className="mt-auto space-y-3 border-t border-line pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">
                    Learning Progress
                  </span>

                  <span className="text-sm font-semibold text-primary">
                    {resource.progress}%
                  </span>
                </div>

                <div
                  className="h-2.5 bg-app-bg rounded-full overflow-hidden"
                  role="progressbar"
                  aria-label={resource.title}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={resource.progress}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      resource.progress === 100
                        ? "bg-success"
                        : "bg-primary"
                    }`}
                    style={{ width: `${resource.progress}%` }}
                  />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor={`progress-${resource.id}`}
                    className="text-xs text-muted"
                  >
                    Update progress (%)
                  </label>

                  <input
                    id={`progress-${resource.id}`}
                    type="number"
                    min="0"
                    max="100"
                    step="1"
                    value={
                      progressValues[resource.id] ?? resource.progress
                    }
                    onChange={(e) =>
                      handleProgressChange(resource.id, e.target.value)
                    }
                    onBlur={() => handleProgressBlur(resource)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.currentTarget.blur();
                      }
                    }}
                    className="form-control w-24 text-center"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default LearningTracker;
