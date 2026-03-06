import { useNavigate } from "react-router-dom";
import { useState } from "react";
import xsuite from "../assets/images/XSuite/x_logo_suite_b.png";

export default function ManageUsers() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");

  const users = [
    {
      name: "John Doe",
      email: "john@email.com",
      role: "User",
      status: "Active",
      lastLogin: "Today",
    },
    {
      name: "Sarah Lee",
      email: "sarah@email.com",
      role: "Staff",
      status: "Active",
      lastLogin: "Yesterday",
    },
    {
      name: "Michael Tan",
      email: "michael@email.com",
      role: "User",
      status: "Suspended",
      lastLogin: "3 days ago",
    },
  ];

  const filteredUsers =
    filter === "All"
      ? users
      : users.filter((u) =>
          filter === "Suspended"
            ? u.status === "Suspended"
            : u.role === filter
        );

  return (
    <>
      <style>{`
        body{
          margin:0;
          font-family: Arial, sans-serif;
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
          margin-bottom:10px;
          cursor:pointer;
          font-size:14px;
        }

        .menu-item.active{
          background: #6366f1;
          color:white;
          font-weight:500;
        }

        /* SIDEBAR SECTION */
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

        h1{
          margin-bottom:20px;
        }

        /* STATS */
        .stats{
          display:grid;
          grid-template-columns:repeat(4,1fr);
          gap:20px;
          margin-bottom:30px;
        }

        .card{
          background:white;
          padding:20px;
          border-radius:10px;
          box-shadow:0 5px 15px rgba(0,0,0,0.05);
        }

        .card-title{
          font-size:13px;
          color:#6b7280;
        }

        .card-value{
          font-size:22px;
          font-weight:700;
          margin-top:5px;
        }

        /* FILTER */
        .filters{
          margin-bottom:20px;
        }

        .filter-btn{
          margin-right:10px;
          padding:8px 14px;
          border:none;
          border-radius:6px;
          cursor:pointer;
          background:#eee;
          transition:0.2s;
        }

        .filter-btn:hover{
          background:#e0e3ff;
        }

        .filter-btn.active{
          background:#6366f1;
          color:white;
          font-weight:500;
        }

        /* TABLE */
        table{
          width:100%;
          border-collapse:collapse;
          background:white;
          border-radius:10px;
          overflow:hidden;
          box-shadow:0 5px 15px rgba(0,0,0,0.05);
        }

        th,td{
          padding:12px;
          text-align:left;
          font-size:14px;
          border-bottom:1px solid #eee;
        }

        th{
          background:#fafafa;
          color:#6b7280;
        }

        .status-active{
          color:green;
          font-weight:600;
        }

        .status-suspended{
          color:red;
          font-weight:600;
        }

        /* ADD USER FORM */
        .add-user{
          display:flex;
          gap:10px;
          margin-bottom:20px;
        }

        .add-user input,
        .add-user select{
          padding:8px;
          border-radius:6px;
          border:1px solid #ddd;
        }

        .add-btn{
          background:#6366f1;
          color:white;
          border:none;
          padding:8px 16px;
          border-radius:6px;
          cursor:pointer;
        }

        /* ACTION BUTTONS */
        .edit-btn{
          background:#3b82f6;
          color:white;
          border:none;
          padding:6px 10px;
          border-radius:6px;
          margin-right:5px;
          cursor:pointer;
        }

        .delete-btn{
          background:#ef4444;
          color:white;
          border:none;
          padding:6px 10px;
          border-radius:6px;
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
                className="submenu-item"
                onClick={()=>navigate("/user")}
              >
                User Dashboard
              </div>

              <div
                className="submenu-item active"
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

          <h1>Manage Users</h1>

          {/* STATS */}
          <div className="stats">

            <div className="card">
              <div className="card-title">Total Users</div>
              <div className="card-value">120</div>
            </div>

            <div className="card">
              <div className="card-title">Staff Accounts</div>
              <div className="card-value">15</div>
            </div>

            <div className="card">
              <div className="card-title">Active Users</div>
              <div className="card-value">110</div>
            </div>

            <div className="card">
              <div className="card-title">Suspended</div>
              <div className="card-value">10</div>
            </div>

          </div>

          {/* FILTER */}
          <div className="filters">
            {["All","User","Staff","Suspended"].map((f)=>(
              <button 
              key={f} 
              onClick={()=>setFilter(f)}
              className={filter === f ? "filter-btn active" : "filter-btn"}
              >
              {f}
              </button>
            ))}
          </div>

          {/* ADD USER */}
          <div className="add-user">

            <input
              type="text"
              placeholder="Name"
              id="name"
            />

            <input
              type="email"
              placeholder="Email"
              id="email"
            />

            <select id="role">
              <option>User</option>
              <option>Staff</option>
            </select>

            <button
              className="add-btn"
              onClick={()=>{
                const name = (document.getElementById("name") as HTMLInputElement).value
                const email = (document.getElementById("email") as HTMLInputElement).value
                const role = (document.getElementById("role") as HTMLSelectElement).value

                if(!name || !email) return

                users.push({
                  name,
                  email,
                  role,
                  status:"Active",
                  lastLogin:"Just now"
                })

                window.location.reload()
              }}
            >
              Add User
            </button>

          </div>

          {/* TABLE */}
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Last Login</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((u,i)=>(
                <tr key={i}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td className={
                    u.status==="Active"
                      ? "status-active"
                      : "status-suspended"
                  }>
                    {u.status}
                  </td>
                  <td>{u.lastLogin}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={()=>alert("Edit feature here")}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={()=>alert("Delete feature here")}
                    >
                      Delete
                    </button>

                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>

      </div>
    </>
  );
}