
import PageTitle from "../components/common/PageTitle";
import ProfileForm from "../features/profile/ProfileForm";
import DataManagement from "../components/common/DataManagement";

function Settings() {
  return (
    <div className="space-y-6">
      <PageTitle
        title="Settings"
        description="Manage your profile, preferences and preparation data."
      />

      <div className="max-w-4xl space-y-6">
        <ProfileForm />
        <DataManagement />
      </div>
    </div>
  );
}

export default Settings;
