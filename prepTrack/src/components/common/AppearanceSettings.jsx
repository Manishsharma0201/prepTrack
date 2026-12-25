
import { useSelector, useDispatch } from "react-redux";
import { Sun, Moon, Monitor, Check } from "lucide-react";

import { updateSettings } from "../../features/profile/profileSlice";

const themes = [
  {
    value: "light",
    label: "Light",
    description: "Use a light appearance",
    icon: Sun,
  },
  {
    value: "dark",
    label: "Dark",
    description: "Use a dark appearance",
    icon: Moon,
  },
  {
    value: "system",
    label: "System",
    description: "Follow your device settings",
    icon: Monitor,
  },
];

function AppearanceSettings() {
  const dispatch = useDispatch();

  const preference = useSelector(
    (state) => state.profile.settings.theme
  );

  const theme = ["light", "dark", "system"].includes(preference)
    ? preference
    : "system";

  return (
    <section className="panel space-y-5">
      <div>
        <h2 className="text-lg font-semibold">Appearance</h2>

        <p className="text-sm text-muted mt-1">
          Customize the appearance of your workspace.
        </p>
      </div>

      <div
        role="group"
        aria-label="Theme preference"
        className="grid grid-cols-1 sm:grid-cols-3 gap-3"
      >
        {themes.map(({ value, label, description, icon: Icon }) => {
          const selected = theme === value;

          return (
            <button
              key={value}
              type="button"
              aria-pressed={selected}
              onClick={() =>
                dispatch(updateSettings({ theme: value }))
              }
              className={`relative rounded-xl border p-4 text-left
                transition-colors space-y-3 ${
                  selected
                    ? "border-primary bg-primary-light"
                    : "border-line hover:bg-app-bg"
                }`}
            >
              <Icon
                size={23}
                className={selected ? "text-primary" : "text-muted"}
              />

              <div>
                <p className="text-sm font-semibold">{label}</p>

                <p className="text-xs text-muted mt-1">
                  {description}
                </p>
              </div>

              {selected && (
                <Check
                  size={17}
                  className="absolute top-3 right-3 text-primary"
                />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default AppearanceSettings;
