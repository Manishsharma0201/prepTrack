import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  deleteResource,
  updateProgress,
} from "../features/learning/learningSlice";
import ResourceForm from "../features/learning/ResourceForm";
import EmptyState from "../components/common/EmptyState";

function LearningTracker() {
  const dispatch = useDispatch();

  const resources = useSelector((state) => state.learning.resources);
  const [progressValues, setProgressValues] = useState({});

  const [showForm, setShowForm] = useState(false);
  const [editingResource, setEditingResource] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const getStatus = (progress) => {
    if (progress === 0) return "Not Started";
    if (progress === 100) return "Completed";
    return "In Progress";
  };

  const categories = [
    ...new Set(resources.map((resource) => resource.category)),
  ].filter(Boolean);

  const filteredResources = resources.filter((resource) => {
    const matchesSearch = resource.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      categoryFilter === "All" || resource.category === categoryFilter;

    const matchesStatus =
      statusFilter === "All" || getStatus(resource.progress) === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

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
    if (window.confirm("Delete this resource?")) {
      dispatch(deleteResource(id));
    }
  };

  const handleProgressChange = (id, progress) => {
    dispatch(
      updateProgress({
        id,
        progress: Number(progress),
        updatedAt: new Date().toISOString(),
      }),
    );
  };

  const handleProgressBlur = (id) => {
  const value = progressValues[id];

  if (value === undefined) return;

  const progress = Number(value);

  if (
    value.trim() !== "" &&
    Number.isInteger(progress) &&
    progress >= 0 &&
    progress <= 100
  ) {
    handleProgressChange(id, progress);
  }

  setProgressValues((prev) => {
    const updated = { ...prev };
    delete updated[id];
    return updated;
  });
};

  const handleClear = () => {
    setCategoryFilter("All");
    setStatusFilter("All");
    setSearchTerm("")
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Learning Tracker</h1>

        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Add Resource
        </button>
      </div>

      {showForm && (
        <ResourceForm
          key={editingResource?.id ?? "new"}
          resource={editingResource}
          onClose={handleClose}
        />
      )}

      {/* Search and filters */}
      <div className="flex flex-wrap gap-3">
        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search resources..."
          className="border p-2 rounded"
        />

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="All">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="All">All Statuses</option>
          <option value="Not Started">Not Started</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
        <button onClick={handleClear} className="border-2 border-red-500 p-1 ">
          Clear Filters
        </button>
      </div>

      {/* Resource list */}
      {resources.length === 0 ? (
        <EmptyState
          title="No resources added yet."
          description="Add your first learning resource to start tracking."
        />
      ) : // <p>No learning resources added yet.</p>
      filteredResources.length === 0 ? (
        <EmptyState
          title="No resources matched."
          description="No resources found matching with filters."
        />
      ) : (
        // <p>No matching resources found.</p>
        <div className="grid gap-4">
          {filteredResources.map((resource) => (
            <div key={resource.id} className="border rounded-lg p-4 space-y-3">
              <h2 className="font-semibold">{resource.title}</h2>

              <p>Category: {resource.category}</p>
              <p>Status: {getStatus(resource.progress)}</p>
              <p>Progress: {resource.progress}%</p>

              {/* Progress bar */}
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${resource.progress}%` }}
                />
              </div>

              {/* Quick progress update */}
              <div className="flex gap-2 items-center">
                <label>Update progress:</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={progressValues[resource.id] ?? resource.progress}
                  onChange={(e) =>
                    setProgressValues((prev) => ({
                      ...prev,
                      [resource.id]: e.target.value,
                    }))
                  }
                  onBlur={() => handleProgressBlur(resource.id)}
                  className="border p-1 rounded w-20"
                />
              </div>

              {resource.resourceUrl && (
                <a
                  href={resource.resourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  Open Resource
                </a>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => handleEdit(resource)}
                  className="text-blue-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(resource.id)}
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

export default LearningTracker;
