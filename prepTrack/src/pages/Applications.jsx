
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  deleteApplication,
  updateApplicationStatus,
} from "../features/applications/applicationsSlice";
import ApplicationForm, {
  APPLICATION_STATUSES,
} from "../features/applications/ApplicationForm";
import EmptyState from "../components/common/EmptyState";

function Applications() {
  const dispatch = useDispatch();

  const applications = useSelector(
    (state) => state.applications.applications
  );

  const [showForm, setShowForm] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");

  const search = searchTerm.trim().toLowerCase();

  const filteredApplications = applications
    .filter((app) => {
      const matchesSearch =
        app.company.toLowerCase().includes(search) ||
        app.role.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" || app.status === statusFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) =>
      sortOrder === "newest"
        ? b.applicationDate.localeCompare(a.applicationDate)
        : a.applicationDate.localeCompare(b.applicationDate)
    );

  const stats = [
    {
      label: "Total Applications",
      value: applications.length,
    },
    {
      label: "In Progress",
      value: applications.filter((app) =>
        ["Applied", "Assessment", "Interview"].includes(app.status)
      ).length,
    },
    {
      label: "Selected",
      value: applications.filter(
        (app) => app.status === "Selected"
      ).length,
    },
    {
      label: "Rejected",
      value: applications.filter(
        (app) => app.status === "Rejected"
      ).length,
    },
  ];

  const handleAdd = () => {
    setEditingApplication(null);
    setShowForm(true);
  };

  const handleEdit = (application) => {
    setEditingApplication(application);
    setShowForm(true);
  };

  const handleClose = () => {
    setShowForm(false);
    setEditingApplication(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this application?")) {
      dispatch(deleteApplication(id));
    }
  };

  const handleStatusChange = (id, status) => {
    dispatch(
      updateApplicationStatus({
        id,
        status,
        updatedAt: new Date().toISOString(),
      })
    );
  };

  const handleClear = () => {
    setSearchTerm("");
    setStatusFilter("All");
    setSortOrder("newest");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-3">
        <h1 className="text-2xl font-bold">Applications Tracker</h1>

        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Add Application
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
        <ApplicationForm
          key={editingApplication?.id ?? "new"}
          application={editingApplication}
          onClose={handleClose}
        />
      )}

      {/* Search, filters and sorting */}
      <div className="flex flex-wrap gap-3">
        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search company or role..."
          className="border p-2 rounded"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="All">All Statuses</option>

          {APPLICATION_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      {/* Applications list */}
      {applications.length === 0 ? (
        <EmptyState
          title="No applications yet"
          description="Add your first job application to start tracking."
        />
      ) : filteredApplications.length === 0 ? (
        <EmptyState
          title="No matching applications"
          description="Try changing your search or filters."
        />
      ) : (
        <div className="grid gap-4">
          {filteredApplications.map((application) => (
            <div
              key={application.id}
              className="border rounded-lg p-4 space-y-3"
            >
              <h2 className="text-lg font-semibold">
                {application.company}
              </h2>

              <p>Role: {application.role}</p>
              <p>Applied on: {application.applicationDate}</p>

              <div className="flex items-center gap-2">
                <span>Status:</span>

                <select
                  value={application.status}
                  onChange={(e) =>
                    handleStatusChange(
                      application.id,
                      e.target.value
                    )
                  }
                  className="border p-1 rounded"
                >
                  {APPLICATION_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              {application.notes && (
                <p>Notes: {application.notes}</p>
              )}

              {application.jobUrl && (
                <a
                  href={application.jobUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  View Job
                </a>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => handleEdit(application)}
                  className="text-blue-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(application.id)}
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

export default Applications;
