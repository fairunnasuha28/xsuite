import { useNavigate } from "react-router-dom";
import xsuite from "../assets/images/XSuite/x_logo_suite_b.png";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const navigate = useNavigate();

  const subscriberData = [
    { month: "Jan", subscribers: 1000 },
    { month: "Feb", subscribers: 1200 },
    { month: "Mar", subscribers: 1400 },
    { month: "Apr", subscribers: 1600 },
    { month: "May", subscribers: 1800 },
    { month: "Jun", subscribers: 2000 },
    { month: "Jul", subscribers: 2300 },
    { month: "Aug", subscribers: 2600 },
    { month: "Sep", subscribers: 2900 },
    { month: "Oct", subscribers: 3200 },
    { month: "Nov", subscribers: 3500 },
    { month: "Dec", subscribers: 3800 },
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
          margin-bottom:40px;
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
          margin-bottom:20px;
        }

        .stat-card{
          background:#ffffff;
          border-radius:10px;
          padding:15px;
          border:1px solid #e5e7eb;
        }

        .stat-number{
          font-size:32px;
          font-weight:bold;
          margin:10px 0;
        }

        /* GRAPH */
        .graph-card{
          background:#ffffff;
          border-radius:12px;
          padding:24px;
          border:1px solid #e5e7eb;
          margin-bottom:32px;
        }

        /* MAIN GRID */
        .main-grid{
          display:grid;
          grid-template-columns:2fr 1fr;
          gap:32px;
        }

        .card{
          background:#ffffff;
          border-radius:12px;
          padding:24px;
          border:1px solid #e5e7eb;
        }

        .engagement-grid{
          display:grid;
          grid-template-columns:repeat(3,1fr);
          gap:20px;
          margin-top:20px;
        }

        .engagement-card{
          background:white;
          padding:30px;
          border-radius:16px;
          text-align:center;
          box-shadow:0 4px 12px rgba(0,0,0,0.05);
        }

        .growth{
          color:#16a34a;
        }

        .risk-row{
          display:flex;
          justify-content:space-between;
          padding:10px 14px;
          border-radius:8px;
          background:#f9fafb;
          margin-bottom:10px;
          font-size:14px;
          align-items: center;
          width: 100%;
        }

        .badge{
          padding:4px 12px;
          border-radius:999px;
          font-size:12px;
          font-weight:500;
        }

        .badge.red{background:#fee2e2;color:#b91c1c;}
        .badge.orange{background:#ffedd5;color:#c2410c;}
        .badge.blue{background:#dbeafe;color:#1d4ed8;}

        .divider{
          height:1px;
          background:#e5e7eb;
          margin:16px 0;
        }

        .secure-status{
          background:#ecfdf5;
          color:#047857;
          padding:12px 14px;
          border-radius:8px;
          font-size:14px;
        }
      `}</style>

      <div className="layout">

        {/* SIDEBAR */}
        <div className="sidebar">

          <div className="logo">
            <img src={xsuite} alt="XSuite" style={{width:"160px"}} />
          </div>

          <div
            className="menu-item active"
            onClick={()=>navigate("/dashboard")}
          >
            Dashboard
          </div>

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

            <h1>Dashboard</h1>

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
              <div>Daily Active Users</div>
              <div className="stat-number">1,983</div>
              <div style={{color:"green"}}>↑ 2.1%</div>
            </div>

            <div className="stat-card">
              <div>Registered Users</div>
              <div className="stat-number">2676</div>
              <div style={{color:"green"}}>↑ 0.5</div>
            </div>

            <div className="stat-card">
              <div>Product Engagement</div>
              <div className="stat-number">78%</div>
              <div style={{color:"green"}}>↑ 3.2%</div>
            </div>

            <div className="stat-card">
              <div>Retention Rate</div>
              <div className="stat-number">87%</div>
              <div style={{color:"green"}}>↑ 1.5%</div>
            </div>

            <div className="stat-card">
              <div>User Satisfaction</div>
              <div className="stat-number">4.6 / 5</div>
              <div style={{color:"green"}}>↑ 0.2</div>
            </div>

          </div>

          {/* GRAPH */}

          <div className="graph-card">

            <h3 style={{marginBottom:"20px"}}>
              Monthly XSuite Subscribers
            </h3>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={subscriberData}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="subscribers"
                  stroke="#6366f1"
                  strokeWidth={3}
                />

              </LineChart>
            </ResponsiveContainer>

          </div>

          {/* LOWER GRID */}

          <div className="main-grid">

            <div className="card">

              <h2>User Engagement Overview</h2>

              <div className="engagement-grid">

                <div className="engagement-card">
                  <p>Total Users</p>
                  <h3>1,284</h3>
                </div>

                <div className="engagement-card">
                  <p>Active This Month</p>
                  <h3>876</h3>
                </div>

                <div className="engagement-card">
                  <p>Growth</p>
                  <h3 className="growth">+12%</h3>
                </div>

              </div>

            </div>

            <div className="card">

              <h3>🛡️ Security & Risk Overview</h3>

              <div className="risk-row">
                <span>Suspicious IP Attempts</span>
                <span className="badge red">4 flagged</span>
              </div>

              <div className="risk-row">
                <span>Users Without 2FA</span>
                <span className="badge orange">18 users</span>
              </div>

              <div className="risk-row">
                <span>Locked Accounts</span>
                <span className="badge red">3 accounts</span>
              </div>

              <div className="risk-row">
                <span>Admin Actions Today</span>
                <span className="badge blue">7 changes</span>
              </div>

              <div className="divider"></div>

              <div className="secure-status">
                ✅ System Security Status: <strong>Secure & Stable</strong>
              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}