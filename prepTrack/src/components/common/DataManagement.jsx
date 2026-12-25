
import { useState } from "react";
import { useDispatch, useStore } from "react-redux";
import { Download, Trash2 } from "lucide-react";

import { resetPreparationData } from "../../app/store";
import { exportPreparationData } from "../../utils/exportUtils";

function DataManagement() {
  const dispatch = useDispatch();
  const store = useStore();

  const [confirmation, setConfirmation] = useState(false);
  const [confirmationText, setConfirmationText] = useState("");

  const handleExport = () => {
    exportPreparationData(store.getState());
  };

  const handleReset = () => {
    if (confirmationText !== "RESET") return;

    dispatch(resetPreparationData());

    setConfirmation(false);
    setConfirmationText("");
  };

  const handleCancel = () => {
    setConfirmation(false);
    setConfirmationText("");
  };

  return (
    <section className="border rounded-xl p-5 space-y-6">
      <h2 className="text-lg font-semibold">Data Management</h2>

      <div className="space-y-3">
        <h3 className="font-medium">Export Data</h3>

        <p className="text-sm text-gray-500">
          Download a copy of your preparation records as a JSON file.
        </p>

        <button
          onClick={handleExport}
          className="flex items-center gap-2 border rounded-lg px-4 py-2"
        >
          <Download size={18} />
          Export Data
        </button>
      </div>

      <hr className="border-gray-200" />

      <div className="space-y-3">
        <h3 className="font-medium text-red-600">
          Reset Preparation Data
        </h3>

        <p className="text-sm text-gray-500">
          Permanently delete all DSA questions, learning resources,
          applications and goals. Your profile will be preserved.
        </p>

        {!confirmation ? (
          <button
            onClick={() => setConfirmation(true)}
            className="flex items-center gap-2 border border-red-500 text-red-600 rounded-lg px-4 py-2"
          >
            <Trash2 size={18} />
            Reset Data
          </button>
        ) : (
          <div className="border border-red-300 rounded-lg p-4 space-y-3">
            <label htmlFor="resetConfirmation" className="block text-sm">
              Type RESET to confirm permanent deletion.
            </label>

            <input
              id="resetConfirmation"
              value={confirmationText}
              onChange={(e) => setConfirmationText(e.target.value)}
              placeholder="RESET"
              className="border rounded-lg p-2 w-full"
            />

            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleReset}
                disabled={confirmationText !== "RESET"}
                className="bg-red-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
              >
                Confirm Reset
              </button>

              <button onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default DataManagement;
