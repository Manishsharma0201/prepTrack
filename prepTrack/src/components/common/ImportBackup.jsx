
import { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { Upload, FileJson, AlertTriangle } from "lucide-react";
import { toast } from "sonner";

import { importPreparationData } from "../../app/store";
import { readBackupFile } from "../../utils/importUtils";

import Button from "./Button";
import ConfirmDialog from "./ConfirmDialog";
import useConfirm from "../../hooks/useConfirm";

function ImportBackup() {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);

  const [backup, setBackup] = useState(null);
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);

  const { confirm, dialogProps } = useConfirm();

  const clearBackup = () => {
    setBackup(null);
    setFileName("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setLoading(true);
    setBackup(null);
    setFileName("");

    try {
      const data = await readBackupFile(file);

      setBackup(data);
      setFileName(file.name);

      toast.success("Backup validated successfully");
    } catch (error) {
      toast.error(error.message || "Unable to read backup");
      clearBackup();
    } finally {
      setLoading(false);
    }
  };

  const handleImport = () => {
    if (!backup) return;

    confirm({
      title: "Restore Backup?",
      description:
        "Your existing preparation records will be replaced with the records from this backup. Your profile and theme preferences will be preserved.",
      confirmText: "Restore Data",
      onConfirm: () => {
        dispatch(importPreparationData(backup));
        clearBackup();
        toast.success("Preparation data restored successfully");
      },
    });
  };

  const counts = backup
    ? [
        {
          label: "DSA Questions",
          value: backup.dsa.questions.length,
        },
        {
          label: "Learning Resources",
          value: backup.learning.resources.length,
        },
        {
          label: "Applications",
          value: backup.applications.applications.length,
        },
        {
          label: "Goals",
          value: backup.goals.goals.length,
        },
      ]
    : [];

  return (
    <div className="space-y-4 border-t border-line pt-5">
      <ConfirmDialog {...dialogProps} />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex-1 min-w-[180px]">
          <h3 className="font-medium">Import Preparation Data</h3>

          <p className="text-sm text-muted mt-1">
            Restore preparation records from a previously
            exported PrepTrack backup.
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={handleFileChange}
          className="hidden"
          disabled={loading}
        />

        <Button
          variant="secondary"
          icon={Upload}
          disabled={loading}
          onClick={() => fileInputRef.current?.click()}
        >
          {loading ? "Validating..." : "Select Backup"}
        </Button>
      </div>

      {backup && (
        <div className="rounded-xl border border-line bg-app-bg p-4 space-y-4">
          <div className="flex items-center gap-3">
            <FileJson size={24} className="text-primary shrink-0" />

            <div className="min-w-0">
              <p className="text-sm font-medium wrap-break-word">
                {fileName}
              </p>

              <p className="text-xs text-success mt-1">
                Valid PrepTrack backup
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {counts.map(({ label, value }) => (
              <div
                key={label}
                className="rounded-lg border border-line bg-surface p-3"
              >
                <p className="text-xs text-muted">{label}</p>
                <p className="text-xl font-semibold mt-1">{value}</p>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-2 text-warning">
            <AlertTriangle size={18} className="shrink-0" />

            <p className="text-xs">
              Restoring this backup will replace your existing
              preparation records. Export your current data first
              if you want to retain it.
            </p>
          </div>

          <div className="flex flex-wrap justify-end gap-3">
            <Button variant="secondary" onClick={clearBackup}>
              Cancel
            </Button>

            <Button icon={Upload} onClick={handleImport}>
              Restore Backup
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ImportBackup;
