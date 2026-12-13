import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import LegalResearchPage from "./pages/LegalResearchPage";
import LegalSectionPage from "./pages/LegalSectionPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import HomePage from "./pages/HomePage";
import PlatformPage from "./pages/PlatformPage";
import ForUsersPage from "./pages/ForUsersPage";
import NotFoundPage from "./pages/NotFoundPage";
import AuthPage from "./pages/AuthPage";
import AccountPage from "./pages/AccountPage";
import CaseDetailsPage from "./pages/CaseDetailsPage";

import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
  }, [darkMode]);

  return (
    <div className="app">
      <Header
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((previous) => !previous)}
      />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/platform" element={<PlatformPage />} />
          <Route path="/users" element={<ForUsersPage />} />

          <Route path="/legal" element={<LegalResearchPage />} />
          <Route
            path="/legal/sections/:sectionId"
            element={<LegalSectionPage />}
          />

          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/register" element={<AuthPage mode="register" />} />
          <Route
            path="/admin/login"
            element={<AuthPage mode="login" admin />}
          />

          <Route element={<ProtectedRoute />}>
            <Route path="/account" element={<AccountPage />} />
            <Route path="/cases/:caseId" element={<CaseDetailsPage />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
            <Route path="/admin" element={<AdminDashboardPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
