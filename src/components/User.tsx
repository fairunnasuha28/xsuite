import { useNavigate } from "react-router-dom";
import xsuite from "../assets/images/XSuite/x_logo_suite_b.png";

export default function User() {
  const navigate = useNavigate();

  return (
    <>
      <style>{`
        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #f3f4ff;
        }

        .layout {
          display: flex;
          min-height: 100vh;
        }
        
        /* SIDEBAR */
        .sidebar {
          width: 240px;
          background: #f3f4ff;
          padding: 30px 20px;
          border-right: 1px solid #e5e7eb;
        }

        .logo {
          margin-bottom: 40px;
        }

        .menu-item {
          padding: 15px 16px;
          border-radius: 8px;
          margin-bottom: 10px;
          font-size: 14px;
          cursor: pointer;
        }

        .menu-item.active {
          background: #6366f1;
          color: white;
          font-weight: 500;
        }

        /* CONTENT */
        .content {
          flex: 1;
          padding: 40px;
        }

        .top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
        }

        .logout-btn {
          padding: 8px 16px;
          border-radius: 6px;
          border: none;
          background: #111827;
          color: white;
          cursor: pointer;
        }
      `}</style>

      <div className="layout">
        {/* SIDEBAR */}
        <div className="sidebar">
          <div className="logo">
            <img src={xsuite} alt="XSuite" style={{ width: "160px" }} />
          </div>

          <div
            className="menu-item"
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </div>

          <div
            className="menu-item active"
            onClick={() => navigate("/user")}
          >
            User
          </div>

          <div
            className="menu-item"
            onClick={() => navigate("/products")}
          >
            Products
          </div>

          <div
            className="menu-item"
            onClick={() => navigate("/settings")}
          >
            Settings
          </div>

          <div
            className="menu-item"
            onClick={() => navigate("/logs")}
          >
            Logs
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="content">
          <div className="top-bar">
            <h1>User Dashboard</h1>
            <button
              className="logout-btn"
              onClick={() => {
                localStorage.clear();
                navigate("/Login");
              }}
            >
              Logout
            </button>
          </div>

          <h2>User Page Working ✅</h2>
          <p>This page now has the exact same sidebar layout as Dashboard.</p>
        </div>
      </div>
    </>
  );
}