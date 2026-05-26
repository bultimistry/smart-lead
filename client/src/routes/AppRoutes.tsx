import {
  Routes,
  Route,
} from "react-router-dom";

import LoginPage from "../pages/LoginPage";
 //import RegisterPage from "../pages/RegisterPage";
 import DashboardPage from "../pages/DashboardPage";
import ProtectedRoute from "./ProtectedRoutes";
import LeadsPage from "../pages/LeadsPage";

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/login"
        element={<LoginPage />}
      />

       {/* <Route
        path="/register"
        element={<RegisterPage />}
      /> */}

      <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <DashboardPage />
    </ProtectedRoute>
  }
/>  

<Route
  path="/leads"
  element={
    <ProtectedRoute>
      <LeadsPage />
    </ProtectedRoute>
  }
/>
    </Routes>
  );
}

export default AppRoutes;