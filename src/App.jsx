import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./layouts/AdminLayout";

// login
import UserLogin from "./pages/UserLogin";
import AdminLogin from "./pages/AdminLogin";

// register
import RegisterUser from "./pages/RegisterUser";
import RegisterAdmin from "./pages/RegisterAdmin";

// admin pages
import AdminDashboard from "./pages/AdminDashboard";
import Users from "./pages/Users";
import Devices from "./pages/Devices";

function UserHome(){ return <div className="p-6">User signed-in and ui user in here</div>; }

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* login */}
      <Route path="/login" element={<UserLogin />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* register */}
      <Route path="/register" element={<RegisterUser />} />
      <Route path="/admin/register" element={<RegisterAdmin />} />

      {/* area user */}
      <Route path="/user" element={<ProtectedRoute role="user"><UserHome/></ProtectedRoute>} />

      {/* area admin */}
      <Route path="/admin" element={<ProtectedRoute role="admin"><AdminLayout/></ProtectedRoute>}>
        <Route path="dashboard" element={<AdminDashboard/>} />
        <Route path="users" element={<Users/>} />
        <Route path="devices" element={<Devices/>} />
        <Route index element={<Navigate to="dashboard" replace />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
