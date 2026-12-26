
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  Plus,
  BriefcaseBusiness,
  Clock,
  CheckCircle2,
  XCircle,
  ExternalLink,
  CalendarDays,
  SearchX,
} from "lucide-react";

import {
  deleteApplication,
  updateApplicationStatus,
} from "../features/applications/applicationsSlice";

import {
  selectApplications,
  selectApplicationStats,
} from "../features/applications/applicationSelectors";

import ApplicationForm from "../features/applications/ApplicationForm";

import { APPLICATION_STATUSES } from "../features/applications/applicationConstants";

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
import { formatDate } from "../utils/dateUtils";

function Applications() {
  const dispatch = useDispatch();

  const { confirm, dialogProps } = useConfirm();

  const applications = useSelector(selectApplications);
  const stats = useSelector(selectApplicationStats);

  const [showForm, setShowForm] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");

  const filteredApplications = applications
    .filter((application) => {
      const search = searchTerm.trim().toLowerCase();

      const matchesSearch = [
        application.company,
        application.role,
      ].some((value) => value.toLowerCase().includes(search));

      return (
        matchesSearch &&
        (statusFilter === "All" ||
          application.status === statusFilter)
      );
    })
    .sort((a, b) =>
      sortOrder === "newest"
        ? b.applicationDate.localeCompare(a.applicationDate)
        : a.applicationDate.localeCompare(b.applicationDate)
    );

  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilter("All");
    setSortOrder("newest");
  };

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
  confirm({
    title: "Delete Application?",
    description: "This application and its recruitment details will be permanently deleted.",
    onConfirm: () => {
      dispatch(deleteApplication(id));
      toast.success("Application deleted successfully");
    },
  });
};

  const handleStatusChange = (id, status) => {
    dispatch(
      updateApplicationStatus({
        id,
        status,
        updatedAt: new Date().toISOString(),
      })
    );
    toast.success(`Application marked as ${status}`);
  };

  return (
    
    <div className="space-y-6">
      <ConfirmDialog {...dialogProps} />
      <PageTitle
        title="Applications"
        description="Manage your job applications and track your recruitment progress."
      >
        <Button icon={Plus} onClick={handleAdd}>
          Add Application
        </Button>
      </PageTitle>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Applications"
          value={stats.total}
          icon={BriefcaseBusiness}
          variant="indigo"
        />

        <StatCard
          title="Active Applications"
          value={stats.active}
          icon={Clock}
          variant="blue"
        />

        <StatCard
          title="Selected"
          value={stats.selected}
          icon={CheckCircle2}
          variant="green"
        />

        <StatCard
          title="Rejected"
          value={stats.rejected}
          icon={XCircle}
          variant="amber"
        />
      </div>

      {showForm && (
        <ApplicationForm
          key={editingApplication?.id ?? "new"}
          application={editingApplication}
          onClose={handleClose}
        />
      )}

      <FilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        placeholder="Search company or role..."
        onClear={clearFilters}
      >
        <FilterSelect
          label="Application status"
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { value: "All", label: "All Statuses" },
            ...APPLICATION_STATUSES.map((status) => ({
              value: status,
              label: status,
            })),
          ]}
        />

        <FilterSelect
          label="Sort applications"
          value={sortOrder}
          onChange={setSortOrder}
          options={[
            { value: "newest", label: "Newest First" },
            { value: "oldest", label: "Oldest First" },
          ]}
        />
      </FilterBar>

      <p className="text-sm text-muted">
        Showing {filteredApplications.length} of {applications.length} applications
      </p>

      {applications.length === 0 ? (
        <div className="panel">
          <EmptyState
            icon={BriefcaseBusiness}
            title="No applications yet"
            description="Add your first job application to start tracking your placement journey."
          >
            <Button icon={Plus} onClick={handleAdd}>
              Add Application
            </Button>
          </EmptyState>
        </div>
      ) : filteredApplications.length === 0 ? (
        <div className="panel">
          <EmptyState
            icon={SearchX}
            title="No matching applications"
            description="Try changing your search or filters."
          >
            <Button variant="secondary" onClick={clearFilters}>
              Clear Filters
            </Button>
          </EmptyState>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {filteredApplications.map((application) => (
            <article
              key={application.id}
              className="panel min-w-0 flex flex-col gap-4 transition-shadow hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                <div className="bg-primary-light text-primary rounded-xl p-3 shrink-0">
                  <BriefcaseBusiness size={22} />
                </div>

                <div className="flex-1 min-w-0">
                  <h2 className="font-semibold wrap-break-word">
                    {application.company}
                  </h2>

                  <p className="text-sm text-muted mt-1 wrap-break-word">
                    {application.role}
                  </p>
                </div>

                <CardActions
                  onEdit={() => handleEdit(application)}
                  onDelete={() => handleDelete(application.id)}
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <StatusBadge status={application.status} />

                <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                  <CalendarDays size={15} />
                  Applied {formatDate(application.applicationDate)}
                </span>
              </div>

              {application.notes && (
                <p className="text-sm text-muted whitespace-pre-wrap wrap-break-word">
                  {application.notes}
                </p>
              )}

              <div className="mt-auto border-t border-line pt-4 flex flex-wrap items-center gap-3">
                {application.jobUrl && (
                  <a
                    href={application.jobUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    View Job
                    <ExternalLink size={14} />
                  </a>
                )}

                <select
                  value={application.status}
                  onChange={(e) =>
                    handleStatusChange(application.id, e.target.value)
                  }
                  aria-label={`Change status of ${application.company} application`}
                  className="form-control sm:w-auto sm:ml-auto"
                >
                  {APPLICATION_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default Applications;
