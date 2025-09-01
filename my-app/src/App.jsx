import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import Studentclubs from "./pages/Studentclubs";
import Sidebar from "./components/Sidebar";
import Studentevents from "./pages/Studentevents";
import Studentprofile from "./pages/Studentprofile";
import Studentnotifications from "./pages/Studentnotifications";
import ClubHeadDashboard from "./pages/ClubHeadDashboard";
import AdminDashboard from "./pages/AdminDashboard";

// Layout component to wrap pages with Sidebar
function Layout({ children }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      {children}
    </div>
  );
}

// ProtectedRoute component to check for auth token and role
function ProtectedRoute({ children, allowedRole }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  console.log("ProtectedRoute checked, token:", !!token, "role:", role);
  return token && role === allowedRole ? children : <Navigate to="/" />;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/StudentDashboard"
          element={
            <ProtectedRoute allowedRole="student">
              <Layout>
                <StudentDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/clubs"
          element={
            <ProtectedRoute allowedRole="student">
              <Layout>
                <Studentclubs />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/events"
          element={
            <ProtectedRoute allowedRole="student">
              <Layout>
                <Studentevents />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute allowedRole="student">
              <Layout>
                <Studentprofile />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/notifications"
          element={
            <ProtectedRoute allowedRole="student">
              <Layout>
                <Studentnotifications />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/ClubHeadDashboard"
          element={
            <ProtectedRoute allowedRole="clubhead">
              <Layout>
                <ClubHeadDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/AdminDashboard"
          element={
            <ProtectedRoute allowedRole="admin">
              <Layout>
                <AdminDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;