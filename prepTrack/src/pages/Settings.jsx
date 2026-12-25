
import ProfileForm from "../features/profile/ProfileForm";
import DataManagement from "../components/common/DataManagement";

function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>

        <p className="text-gray-500">
          Manage your profile and preparation data.
        </p>
      </div>

      <ProfileForm />
      <DataManagement />
    </div>
  );
}

export default Settings;
