import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Bell } from "lucide-react";
import clubsImage from "../assets/clubs.jpg";
import myClubsImage from "../assets/myclubs.jpg";
import eventsImage from "../assets/events.jpg";

export default function ClubHeadDashboard() {
  const [notifications, setNotifications] = useState({ count: 3, message: "New club applications and event updates" });
  const navigate = useNavigate();
  const studentName = localStorage.getItem("studentName") || "Club Head";

  console.log("ClubHeadDashboard rendered, studentName:", studentName);

  useEffect(() => {
    let isMounted = true;

    const fetchNotifications = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          console.log("No token found, redirecting to login");
          navigate("/");
          return;
        }
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/notifications`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        console.log("Notifications API status:", response.status);
        const data = await response.json();
        if (response.ok && isMounted) {
          setNotifications({ count: data.count, message: data.message });
        } else {
          console.error("Failed to fetch notifications:", data.message || "No message");
        }
      } catch (err) {
        console.error("Error fetching notifications:", err);
      }
    };
    fetchNotifications();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  const handleNotificationClick = () => {
    navigate("/notifications");
  };

  const handleCardClick = (type) => {
    switch (type) {
      case "clubs":
        navigate("/clubs");
        break;
      case "my-clubs":
        navigate("/my-clubs");
        break;
      case "events":
        navigate("/events");
        break;
      default:
        break;
    }
  };

  return (
    <div style={{ flex: 1, padding: "30px", backgroundColor: "#f8f9fa" }}>
      <div style={styles.header}>
        <h1 style={styles.heading}>Welcome back, {studentName}!</h1>
      </div>

      <div
        style={styles.notificationBox}
        onClick={handleNotificationClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && handleNotificationClick()}
        aria-label="Notification details"
      >
        <div>
          <p style={{ fontSize: "18px", margin: 0 }}>
            <strong>{notifications.count} unread</strong>
          </p>
          <p style={{ fontSize: "20px", margin: "5px 0" }}>
            <strong>Notifications</strong>
            <br />
            <span style={{ fontSize: "14px", color: "#555" }}>
              {notifications.message}
            </span>
          </p>
        </div>
        <div style={styles.notificationIcon}>
          <Bell
            size={26}
            color="black"
            style={{ cursor: "pointer", background: "white", borderRadius: "100%", padding: "4px" }}
            onClick={handleNotificationClick}
            aria-label="View notifications"
          />
          {notifications.count > 0 && <span style={styles.badge}>{notifications.count}</span>}
        </div>
      </div>

      <h2 style={styles.sectionTitle}>Explore</h2>
      <div style={styles.exploreGrid}>
        <div
          style={styles.card}
          onClick={() => handleCardClick("clubs")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && handleCardClick("clubs")}
          aria-label="Discover Clubs"
        >
          <img
            src={clubsImage}
            alt="Discover Clubs"
            style={{ width: "100%", borderRadius: "8px", height: "120px", objectFit: "cover" }}
            onError={(e) => (e.target.src = "/assets/default-club.jpg")}
          />
          <h3 style={styles.cardTitle}>Discover Clubs</h3>
          <p style={styles.cardText}>Find clubs that match your interests</p>
        </div>
        <div
          style={styles.card}
          onClick={() => handleCardClick("my-clubs")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && handleCardClick("my-clubs")}
          aria-label="My Clubs"
        >
          <img
            src={myClubsImage}
            alt="My Clubs"
            style={{ width: "100%", borderRadius: "8px", height: "120px", objectFit: "cover" }}
            onError={(e) => (e.target.src = "/assets/default-club.jpg")}
          />
          <h3 style={styles.cardTitle}>My Clubs</h3>
          <p style={styles.cardText}>Manage your club memberships and activities</p>
        </div>
        <div
          style={styles.card}
          onClick={() => handleCardClick("events")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && handleCardClick("events")}
          aria-label="Upcoming Events"
        >
          <img
            src={eventsImage}
            alt="Upcoming Events"
            style={{ width: "100%", borderRadius: "8px", height: "120px", objectFit: "cover" }}
            onError={(e) => (e.target.src = "/assets/default-club.jpg")}
          />
          <h3 style={styles.cardTitle}>Upcoming Events</h3>
          <p style={styles.cardText}>View and register for upcoming club events</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heading: {
    fontSize: "30px",
    fontWeight: "bold",
    margin: 0,
  },
  notificationBox: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
    padding: "20px",
    marginTop: "20px",
    borderRadius: "10px",
    boxShadow: "0 3px 8px rgba(0,0,0,0.05)",
    cursor: "pointer",
  },
  notificationIcon: {
    position: "relative",
    backgroundColor: "white",
    padding: "12px",
    borderRadius: "10px",
  },
  badge: {
    position: "absolute",
    top: "2px",
    right: "2px",
    background: "white",
    color: "black",
    fontSize: "10px",
    borderRadius: "50%",
    border: "1px solid #ccc",
    padding: "2px 6px",
  },
  sectionTitle: {
    marginTop: "25px",
    fontSize: "24px",
    fontWeight: "600",
  },
  exploreGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    marginTop: "15px",
    width: "100%",
  },
  card: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 3px 8px rgba(0,0,0,0.05)",
    textAlign: "center",
    cursor: "pointer",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  cardTitle: {
    fontSize: "18px",
    margin: "10px 0 5px 0",
  },
  cardText: {
    fontSize: "14px",
    margin: "5px 0",
    color: "#666",
  },
};