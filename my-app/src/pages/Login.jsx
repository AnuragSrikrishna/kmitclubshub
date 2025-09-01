import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false); // State for loading
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      // Backend: Replace with your API endpoint, e.g., https://your-api.com/api/auth/login

      console.log("API response status:", response.status); // Debug: Log response status
      const data = await response.json();
      console.log("API response data:", data); // Debug: Log response data

      if (response.ok) {
        localStorage.setItem("token", data.token); // Backend: Store auth token from API response
        localStorage.setItem("role", data.role); // Backend: Store role for redirection and protected routes
        localStorage.setItem("studentName", data.studentName);
         // Backend: Store student name for dashboard
        console.log("Redirecting based on role:", data.role); // Debug: Log role before redirect
        // Redirect based on role
        switch (data.role) {
          case "student":
            navigate("/StudentDashboard");
            break;
          case "clubhead":
            navigate("/ClubHeadDashboard");
            break;
          case "admin":
            navigate("/AdminDashboard");
            break;
          default:
            setError("Unknown role");
            console.error("Unknown role:", data.role);
        }
      } else {
        setError(data.message || "Login failed");
      }
    } catch (err) {
      console.error("Network error:", err); // Debug: Log network error
      setError("Network error, please try again");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#fff",
        fontFamily: "Arial, sans-serif",
        color: "#333",
        textAlign: "center",
        boxSizing: "border-box",
      }}
    >
      {/* Logo */}
      <img
        src="/src/assets/logo.png" // Backend: Ensure logo path is correct in your project
        alt="Logo"
        style={{
          width: "300px",
          marginBottom: "0px",
          boxSizing: "border-box",
        }}
      />

      <h2 style={{ marginBottom: "30px", color: "#333" }}>Login</h2>

      <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value.trim())} // Backend: Trim input to avoid whitespace issues
          required
          style={{
            width: "350px",
            padding: "12px 15px",
            margin: "10px 0",
            borderRadius: "5px",
            border: "1px solid #ccc",
            outline: "none",
            background: "#fafafa",
            color: "#333",
            boxSizing: "border-box",
          }}
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            width: "350px",
            padding: "12px 15px",
            margin: "10px 0",
            borderRadius: "5px",
            border: "1px solid #ccc",
            outline: "none",
            background: "#fafafa",
            color: "#333",
            boxSizing: "border-box",
          }}
        />
        <button
          type="submit"
          disabled={isLoading}
          style={{
            width: "350px",
            padding: "12px",
            margin: "10px 0",
            borderRadius: "5px",
            border: "none",
            background: isLoading ? "#666" : "#000", // Gray when loading
            color: "#fff",
            fontWeight: "bold",
            cursor: isLoading ? "not-allowed" : "pointer",
            transition: "background 0.3s",
            boxSizing: "border-box",
          }}
          onMouseOver={(e) => !isLoading && (e.target.style.background = "#333")}
          onMouseOut={(e) => !isLoading && (e.target.style.background = "#000")}
          // Consider using CSS :hover for better performance
        >
          {isLoading ? "Logging in..." : "Login"}
        </button>
      </form>

      {error && (
        <p style={{ color: "#d32f2f", margin: "10px 0", fontSize: "14px" }}>
          {error}
        </p>
      )}

    </div>
  );
}