
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateProfile } from "./profileSlice";

function ProfileForm() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.profile.user);

  const [formData, setFormData] = useState({ ...user });
  const [saved, setSaved] = useState(false);

  const fields = [
    { name: "name", label: "Full Name", type: "text" },
    { name: "email", label: "Email", type: "email" },
    { name: "college", label: "College", type: "text" },
    { name: "targetRole", label: "Target Job Role", type: "text" },
  ];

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
      Object.entries(formData).map(([key, value]) => [
        key,
        value.trim(),
      ])
    );

    dispatch(updateProfile(data));
    setFormData(data);
    setSaved(true);
  };

  return (
    <section className="border rounded-xl p-5 space-y-4">
      <h2 className="text-lg font-semibold">Your Profile</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fields.map((field) => (
            <div key={field.name} className="space-y-1">
              <label htmlFor={field.name}>
                {field.label}
              </label>

              <input
                id={field.name}
                name={field.name}
                type={field.type}
                value={formData[field.name] ?? ""}
                onChange={handleChange}
                className="w-full border rounded-lg p-2"
              />
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Save Profile
        </button>

        {saved && (
          <p role="status" className="text-green-600 text-sm">
            Profile saved successfully.
          </p>
        )}
      </form>
    </section>
  );
}

export default ProfileForm;
