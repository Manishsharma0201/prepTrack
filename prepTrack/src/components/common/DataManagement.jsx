
import { useState } from "react";
import { useDispatch, useStore } from "react-redux";
import { Download, Trash2, Database, AlertTriangle } from "lucide-react";
import { toast } from "sonner";

import { resetPreparationData } from "../../app/store";
import { exportPreparationData } from "../../utils/exportUtils";
import ImportBackup from "./ImportBackup";
import Button from "./Button";

function DataManagement() {
  const dispatch = useDispatch();
  const store = useStore();

  const [showConfirmation, setShowConfirmation] = useState(false);
  const [confirmationText, setConfirmationText] = useState("");

  const handleExport = () => {
  try {
    exportPreparationData(store.getState());
    toast.success("Data export started");
  } catch (error) {
    console.error(error);
    toast.error("Unable to export preparation data");
  }
};

  const handleCancel = () => {
    setShowConfirmation(false);
    setConfirmationText("");
  };

  const handleReset = () => {
  if (confirmationText !== "RESET") return;

  dispatch(resetPreparationData());
  handleCancel();

  toast.success("Preparation records cleared");
};

  return (
    <section className="panel space-y-6">
      <div>
        <h2 className="text-lg font-semibold">
          Data Management
        </h2>

        <p className="text-sm text-muted mt-1">
          Manage your locally stored preparation records.
        </p>
      </div>

      <div className="rounded-xl bg-app-bg border border-line p-4 flex items-start gap-3">
        <Database size={20} className="text-primary shrink-0 mt-0.5" />

        <div>
          <h3 className="text-sm font-semibold">
            Local Storage
          </h3>

          <p className="text-sm text-muted mt-1">
            Your preparation data is stored in this browser.
            It persists after refreshing but is not synchronized
            across devices.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex-1 min-w-[180px]">
          <h3 className="font-medium">
            Export Preparation Data
          </h3>

          <p className="text-sm text-muted mt-1">
            Download your DSA, learning, application and goal
            records as a JSON file.
          </p>
        </div>

        <Button
          variant="secondary"
          icon={Download}
          onClick={handleExport}
        >
          Export Data
        </Button>
      </div>

      <ImportBackup />

      <div className="border border-danger/30 rounded-xl p-4 space-y-4">
        <div className="flex items-center gap-2 text-danger">
          <AlertTriangle size={19} />
          <h3 className="font-semibold">Danger Zone</h3>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex-1 min-w-[180px]">
            <h4 className="text-sm font-medium">
              Reset Preparation Data
            </h4>

            <p className="text-sm text-muted mt-1">
              Permanently delete all preparation records.
              Your personal profile will be preserved.
            </p>
          </div>

          {!showConfirmation && (
            <Button
              variant="outlineDanger"
              icon={Trash2}
              onClick={() => setShowConfirmation(true)}
            >
              Reset Data
            </Button>
          )}
        </div>

        {showConfirmation && (
          <div className="space-y-4 border-t border-danger/20 pt-4">
            <p className="text-sm text-danger">
              This action cannot be undone. Export your data
              before proceeding if you want to retain a copy.
            </p>

            <div>
              <label htmlFor="reset-confirmation" className="form-label">
                Type RESET to confirm
              </label>

              <input
                id="reset-confirmation"
                value={confirmationText}
                onChange={(e) => setConfirmationText(e.target.value)}
                placeholder="RESET"
                autoComplete="off"
                className="form-control"
              />
            </div>

            <div className="flex flex-wrap justify-end gap-3">
              <Button variant="secondary" onClick={handleCancel}>
                Cancel
              </Button>

              <Button
                variant="danger"
                icon={Trash2}
                disabled={confirmationText !== "RESET"}
                onClick={handleReset}
              >
                Permanently Delete Data
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default DataManagement;
