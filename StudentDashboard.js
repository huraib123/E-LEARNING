import React from "react";
import { useNavigate } from "react-router-dom";

export default function StudentDashboard({ user }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login", { state: { message: "Logged out successfully!" } });
  };

  return (
    <div className="dashboard-wrapper">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="brand">SkillCore</h2>
        <div className="sidebar-user">
          <img
            src={
              user.imageurl ||
              "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            }
            alt="User Avatar"
          />
          <h3>{user.fullname}</h3>
          <p className="role">{user.role}</p>
        </div>

        <div className="sidebar-links">
          <button className="sidebar-btn active">Dashboard</button>
          <button className="sidebar-btn" onClick={()=>navigate("/studentprofile")}>My Profile</button>
          <button className="sidebar-btn">Settings</button>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <header className="dashboard-header">
          <h1>Welcome, {user.fullname}! 👋</h1>
          <p>{user.email}</p>
          <p>📞 {user.phonenumber}</p>
        </header>

        <section className="courses-section">
          <h2>📚 Enrolled Courses</h2>
          {user.totalenrolls && user.totalenrolls.length > 0 ? (
            <div className="courses-grid">
              {user.totalenrolls.map((enroll, index) => (
                <div className="course-card" key={index}>
                  <img
                    src={
                      enroll.course?.thumbnailUrl ||
                      "https://via.placeholder.com/300x180"
                    }
                    alt={enroll.course?.title}
                  />
                  <div className="course-content">
                    <h4>{enroll.course?.title}</h4>
                    <p>{enroll.course?.description}</p>
                    <p className="instructor">
                      👨‍🏫 {enroll.course?.instructor?.fullname}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty">You haven’t enrolled in any courses yet.</p>
          )}
        </section>
      </main>
    </div>
  );
}
