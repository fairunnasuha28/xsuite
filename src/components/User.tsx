import { useNavigate } from "react-router-dom";
import xsuite from "../assets/images/XSuite/x_logo_suite_b.png";

export default function User() {
  const navigate = useNavigate();

  const users = [
    {
      name: "John Doe",
      email: "john@example.com",
      role: "Admin",
      status: "Active",
      lastLogin: "2 hours ago",
    },
    {
      name: "Sarah Tan",
      email: "sarah@example.com",
      role: "Manager",
      status: "Active",
      lastLogin: "1 day ago",
    },
    {
      name: "Michael Lee",
      email: "michael@example.com",
      role: "User",
      status: "Inactive",
      lastLogin: "3 days ago",
    },
  ];

  return (
    <>
      <style>{`
        body{
          margin:0;
          font-family:Arial, sans-serif;
          background:#f3f4ff;
        }

        .layout{
          display:flex;
          min-height:100vh;
        }

        /* SIDEBAR */
        .sidebar{
          width:240px;
          background:#f3f4ff;
          padding:30px 20px;
          border-right:1px solid #e5e7eb;
        }

        .logo{
          margin-bottom:40px;
        }

        .menu-item{
          padding:14px 16px;
          border-radius:8px;
          font-size:14px;
          cursor:pointer;
          margin-bottom:10px;
        }

        .menu-item:hover{
          background:#eef0ff;
        }

        .menu-item.active{
          background:#6366f1;
          color:white;
          font-weight:500;
        }

        /* SIDEBAR SECTIONS */
        .menu-section{
          margin-bottom:20px;
        }

        .menu-title{
          padding:10px 16px;
          font-size:13px;
          font-weight:600;
          color:#6b7280;
          text-transform:uppercase;
        }

        .submenu{
          margin-left:18px;
          border-left:2px solid #e5e7eb;
          padding-left:12px;
        }

        .submenu-item{
          padding:10px 12px;
          font-size:14px;
          cursor:pointer;
          border-radius:6px;
          margin-bottom:5px;
        }

        .submenu-item:hover{
          background:#eef0ff;
        }

        .submenu-item.active{
          background:#6366f1;
          color:white;
        }

        /* CONTENT */
        .content{
          flex:1;
          padding:40px;
        }

        .top-bar{
          display:flex;
          justify-content:space-between;
          align-items:center;
          margin-bottom:30px;
        }

        .logout-btn{
          padding:8px 16px;
          border-radius:6px;
          border:none;
          background:#111827;
          color:white;
          cursor:pointer;
        }

        /* STATS */
        .stats-grid{
          display:grid;
          grid-template-columns:repeat(5,1fr);
          gap:20px;
          margin-bottom:30px;
        }

        .stat-card{
          background:white;
          padding:20px;
          border-radius:10px;
          box-shadow:0 5px 15px rgba(0,0,0,0.05);
        }

        .stat-title{
          font-size:13px;
          color:#6b7280;
        }

        .stat-value{
          font-size:22px;
          font-weight:700;
          margin-top:5px;
        }

        /* MAIN GRID */
        .main-grid{
          display:grid;
          grid-template-columns:2fr 1fr;
          gap:25px;
        }

        .card{
          background:white;
          padding:25px;
          border-radius:10px;
          box-shadow:0 5px 15px rgba(0,0,0,0.05);
        }

        .card-title{
          font-size:18px;
          font-weight:600;
          margin-bottom:15px;
        }

        /* TABLE */

        table{
          width:100%;
          border-collapse:collapse;
        }

        th,td{
          text-align:left;
          padding:10px;
          font-size:14px;
          border-bottom:1px solid #eee;
        }

        th{
          color:#6b7280;
          font-weight:500;
        }

        /* BUTTONS */

        .action-btn{
          width:100%;
          padding:10px;
          margin-bottom:10px;
          border-radius:8px;
          border:none;
          background:#6366f1;
          color:white;
          cursor:pointer;
        }
      `}</style>

      <div className="layout">

        {/* SIDEBAR */}
        <div className="sidebar">
          <div className="logo">
            <img src={xsuite} alt="XSuite" style={{width:"160px"}}/>
          </div>

          <div
            className="menu-item"
            onClick={()=>navigate("/dashboard")}
          >
            Dashboard
          </div>

          {/* USER SECTION */}
          <div className="menu-section">

            <div className="menu-title">
              User
            </div>

            <div className="submenu">

              <div
                className="submenu-item active"
                onClick={()=>navigate("/user")}
              >
                User Dashboard
              </div>

              <div
                className="submenu-item"
                onClick={()=>navigate("/manage")}
              >
                Manage Users
              </div>
            </div>
          </div>

          {/* PRODUCTS SECTION */}
        <div className="menu-section">

          <div className="menu-title">
            Products
          </div>

          <div className="submenu">
            
            <div
                className="submenu-item"
                onClick={()=>navigate("/productdash")}
              >
                Product Dashboard
              </div>

            <div
              className="submenu-item"
              onClick={()=>navigate("/subscription")}
            >
              Subscription
            </div>
          </div>
        </div>

        <div
            className="menu-item"
            onClick={()=>navigate("/approval")}
          >
            Approval
          </div>

          <div
            className="menu-item"
            onClick={()=>navigate("/payment")}
          >
            Payment
          </div>

          <div
            className="menu-item"
            onClick={()=>navigate("/settings")}
          >
            Settings
          </div>

          <div
            className="menu-item"
            onClick={()=>navigate("/logs")}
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
              onClick={()=>{
                localStorage.clear();
                navigate("/login");
              }}
            >
              Logout
            </button>

          </div>

          {/* STATS */}

          <div className="stats-grid">

            <div className="stat-card">
              <div className="stat-title">Total Users</div>
              <div className="stat-value">1,245</div>
            </div>

            <div className="stat-card">
              <div className="stat-title">Active Users</div>
              <div className="stat-value">1,102</div>
            </div>

            <div className="stat-card">
              <div className="stat-title">New Users</div>
              <div className="stat-value">42</div>
            </div>

            <div className="stat-card">
              <div className="stat-title">Admins</div>
              <div className="stat-value">8</div>
            </div>

            <div className="stat-card">
              <div className="stat-title">Pending</div>
              <div className="stat-value">12</div>
            </div>

          </div>

          {/* MAIN GRID */}

          <div className="main-grid">

            {/* USER TABLE */}

            <div className="card">

              <div className="card-title">
                User Management
              </div>

              <table>

                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Last Login</th>
                  </tr>
                </thead>

                <tbody>

                  {users.map((user,index)=>(
                    <tr key={index}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.role}</td>
                      <td>{user.status}</td>
                      <td>{user.lastLogin}</td>
                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

            {/* RIGHT SIDE */}

            <div>

              <div className="card">

                <div className="card-title">
                  Quick Actions
                </div>

                <button className="action-btn">
                  Add User
                </button>

                <button className="action-btn">
                  Invite User
                </button>

                <button className="action-btn">
                  Export Users
                </button>

              </div>

              <div
                className="card"
                style={{marginTop:"20px"}}
              >

                <div className="card-title">
                  Security Overview
                </div>

                <p>✔ Multi-factor authentication enabled</p>
                <p>✔ Password policy active</p>
                <p>⚠ 3 users need password reset</p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}