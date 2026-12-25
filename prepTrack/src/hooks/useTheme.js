
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

function useTheme() {
  const preference = useSelector(
    (state) => state.profile.settings.theme
  );

  const theme = ["light", "dark", "system"].includes(preference)
    ? preference
    : "system";

  const [systemDark, setSystemDark] = useState(() =>
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

    const handleChange = (e) => {
      setSystemDark(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const resolvedTheme =
    theme === "system"
      ? systemDark
        ? "dark"
        : "light"
      : theme;

  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      resolvedTheme === "dark"
    );
  }, [resolvedTheme]);

  return resolvedTheme;
}

export default useTheme;
