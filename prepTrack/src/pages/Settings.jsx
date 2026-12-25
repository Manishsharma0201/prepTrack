import PageTitle from "../components/common/PageTitle";
import ProfileForm from "../features/profile/ProfileForm";
import DataManagement from "../components/common/DataManagement";
import AppearanceSettings from "../components/common/AppearanceSettings";

function Settings() {
  return (
    <div className="max-w-4xl space-y-6">
      <PageTitle
        title="Settings"
        description="Manage your profile, preferences and preparation data."
      />
      <ProfileForm />
      <AppearanceSettings />
      <DataManagement />
    </div>
  );
}

export default Settings;
