
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { UserRound, Save, CheckCircle2 } from "lucide-react";

import { updateProfile } from "./profileSlice";
import Button from "../../components/common/Button";

const fields = [
  {
    name: "name",
    label: "Full Name",
    placeholder: "Enter your name",
    type: "text",
  },
  {
    name: "email",
    label: "Email Address",
    placeholder: "you@example.com",
    type: "email",
  },
  {
    name: "college",
    label: "College / University",
    placeholder: "Enter your college name",
    type: "text",
  },
  {
    name: "targetRole",
    label: "Target Job Role",
    placeholder: "e.g. Software Developer",
    type: "text",
  },
];

function ProfileForm() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.profile.user);

  const [formData, setFormData] = useState({ ...user });
  const [saved, setSaved] = useState(false);

  const initials = user.name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = Object.fromEntries(
      fields.map(({ name }) => [
        name,
        formData[name].trim(),
      ])
    );

    dispatch(updateProfile(data));
    setFormData(data);
    setSaved(true);
  };

  return (
    <section className="panel space-y-6">
      <div>
        <h2 className="text-lg font-semibold">
          Personal Profile
        </h2>

        <p className="text-sm text-muted mt-1">
          Personalize your preparation workspace.
        </p>
      </div>

      <div className="flex items-center gap-4 border-b border-line pb-6">
        <div className="size-16 rounded-full bg-primary-light text-primary flex items-center justify-center text-xl font-semibold shrink-0">
          {initials || <UserRound size={28} />}
        </div>

        <div className="min-w-0">
          <h3 className="font-semibold wrap-break-word">
            {user.name || "Your Profile"}
          </h3>

          <p className="text-sm text-muted mt-1 wrap-break-word">
            {user.targetRole || "Placement Aspirant"}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fields.map(({ name, label, placeholder, type }) => (
            <div key={name}>
              <label htmlFor={`profile-${name}`} className="form-label">
                {label}
              </label>

              <input
                id={`profile-${name}`}
                name={name}
                type={type}
                value={formData[name]}
                onChange={handleChange}
                placeholder={placeholder}
                className="form-control"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <div role="status">
            {saved && (
              <p className="inline-flex items-center gap-2 text-sm text-success">
                <CheckCircle2 size={17} />
                Profile saved successfully.
              </p>
            )}
          </div>

          <Button type="submit" icon={Save}>
            Save Changes
          </Button>
        </div>
      </form>
    </section>
  );
}

export default ProfileForm;
