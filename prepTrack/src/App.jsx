import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import MainLayout from "./components/layout/MainLayout";

import Dashboard from "./pages/Dashboard";
import DSATracker from "./pages/DSATracker";
import LearningTracker from "./pages/LearningTracker";
import Applications from "./pages/Applications";
import Goals from "./pages/Goals";
import Settings from "./pages/Settings";
import useTheme from "./hooks/useTheme";

function App() {
  const resolvedTheme = useTheme();
  return (
    <BrowserRouter>
      <Toaster
        theme={resolvedTheme}
        position="bottom-right"
        richColors
        closeButton
        duration={3000}
      />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dsa" element={<DSATracker />} />
          <Route path="/learning" element={<LearningTracker />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
