import React from "react";
import { Link } from "react-router-dom";
import { Home, Users, Calendar, User } from "lucide-react";

export default function Sidebar() {
  return (
    <aside style={styles.sidebar}>
      <div style={styles.logo}>
  <img
    src="/src/assets/logo.png"
    alt="ClubHub Logo"
    style={{
      width: "100px",
      display: "block",
      margin: "0 auto",
      marginTop: "-20px", // moves the logo a bit up
      marginRight: "90px",
      padding:"-20px"
    }}
    onError={(e) => (e.target.src = "/src/assets/fallback-logo.png")}
  />
  <div style={styles.separator}>______________________________</div>
</div>

      <nav style={styles.nav}>
        <Link
          to="/StudentDashboard"
          style={styles.navItem}
          onClick={() => {
            // Backend: Fetch dashboard data on click, e.g., /api/dashboard
          }}
        >
          <Home size={20} /> Dashboard
        </Link>
        <Link
          to="/clubs"
          style={styles.navItem}
          onClick={() => {
            // Backend: Fetch club list on click, e.g., /api/clubs
          }}
        >
          <Users size={20} /> Clubs
        </Link>
        <Link
          to="/Studentevents"
          style={styles.navItem}
          onClick={() => {
            // Backend: Fetch events on click, e.g., /api/events
          }}
        >
        
            
       
          <Calendar size={20} /> Events
        </Link>
      </nav>
      <div style={styles.profileLinkContainer}>
        <Link
          to="/Studentprofile"
          style={styles.navItem}
          onClick={() => {
            // Backend: Fetch user profile on click, e.g., /api/profile
          }}
        >
          <User size={20} /> Profile
        </Link>
      </div>
    </aside>
  );
}

const styles = {
  sidebar: {
    width: "240px",
    backgroundColor: "white",
    padding: "25px",
    boxShadow: "2px 0 8px rgba(0,0,0,0.05)",
    display: "flex",
    flexDirection: "column",
  },
  logo: {
    marginBottom: "30px",
    textAlign: "center",
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
        profileLinkContainer: {
          marginTop: "auto",
          paddingTop: "20px",
        },
  navItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    textDecoration: "none",
    color: "#444",
    fontSize: "20px",
    fontWeight: "500",
    padding: "12px 10px",
    borderRadius: "8px",
    transition: "background 0.2s ease, color 0.2s ease",
  },
};