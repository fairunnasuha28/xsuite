import { useNavigate } from "react-router-dom";
import { useState } from "react";
import xsuite from "../assets/images/XSuite/x_logo_suite_b.png";

export default function Approval() {

  const navigate = useNavigate();

  /* ================= XVERSE REQUESTS ================= */

  const [xverseRequests,setXverseRequests] = useState([
    {id:1, username:"Ali", email:"ali@email.com", plan:"Plus", status:"Pending", date:"12/03/2026"},
    {id:2, username:"Sarah", email:"sarah@email.com", plan:"Basic", status:"Pending", date:"11/03/2026"},
  ]);

  const approveXverse = (id:number)=>{
    setXverseRequests(
      xverseRequests.map(r =>
        r.id === id ? {...r,status:"Approved"} : r
      )
    );
  };

  const denyXverse = (id:number)=>{
    setXverseRequests(
      xverseRequests.map(r =>
        r.id === id ? {...r,status:"Denied"} : r
      )
    );
  };

  /* ================= ENTERPRISE REQUESTS ================= */

  const [enterpriseRequests,setEnterpriseRequests] = useState([
    {id:1, company:"ABC Sdn Bhd", email:"admin@abc.com", product:"XAssist", status:"Pending", date:"12/03/2026"},
    {id:2, company:"Nova Digital", email:"contact@nova.com", product:"XTrade", status:"Pending", date:"10/03/2026"},
  ]);

  const approveEnterprise = (id:number)=>{
    setEnterpriseRequests(
      enterpriseRequests.map(r =>
        r.id === id ? {...r,status:"Approved"} : r
      )
    );
  };

  const denyEnterprise = (id:number)=>{
    setEnterpriseRequests(
      enterpriseRequests.map(r =>
        r.id === id ? {...r,status:"Denied"} : r
      )
    );
  };

  return (
    <>
      <style>{`

      body{
        margin:0;
        font-family:"Inter", Arial, sans-serif;
        background:#f5f7ff;
      }

      .layout{
        display:flex;
        min-height:100vh;
      }

      /* SIDEBAR */
      .sidebar{
        width:240px;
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

      .menu-item:hover{
        background:#eef2ff;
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
        background:#e0e7ff;
      }

        /* CONTENT */
      .content{
        flex:1;
        padding:40px;
      }

      .title{
        font-size:28px;
        font-weight:600;
        margin-bottom:30px;
      }

      /* SECTION TITLES */
      .section-title{
        font-size:20px;
        font-weight:600;
        margin:30px 0 10px 0;
      }

    /* TABLE */
        table{
        width:100%;
        border-collapse:collapse;
        background:white;
        border-radius:10px;
        overflow:hidden;
        }

        table{
        width:100%;
        border-collapse:collapse;
        table-layout: fixed;
        }

        th{
        background:#f3f4f6;
        text-align:left;
        font-size:14px;
        padding:14px 18px;
        color:#374151;
        font-weight:600;
        }

        td{
        padding:16px 18px;
        font-size:14px;
        border-bottom:1px solid #e5e7eb;
        background:white;
        }

        tr:hover{
        background:#f9fafb;
        }
        
    /* BUTTONS */
      button{
        border:none;
        padding:6px 14px;
        border-radius:6px;
        cursor:pointer;
        margin-right:6px;
        font-size:13px;
      }

      .approve{
        background:#16a34a;
        color:white;
      }

      .deny{
        background:#dc2626;
        color:white;
      }

      /* STATUS COLORS */s
      .status-approved{
        color:#16a34a;
        font-weight:600;
      }

      .status-denied{
        color:#dc2626;
        font-weight:600;
      }

      .status-pending{
        color:#ca8a04;
        font-weight:600;
      }

      `}</style>

      <div className="layout">

        {/* SIDEBAR */}

        <div className="sidebar">

          <div className="logo">
            <img src={xsuite} alt="XSuite" style={{width:"160px"}}/>
          </div>

          <div className="menu-item" onClick={()=>navigate("/dashboard")}>
            Dashboard
          </div>

          <div className="menu-section">

            <div className="menu-title">User</div>

            <div className="submenu">

              <div className="submenu-item" onClick={()=>navigate("/user")}>
                User Dashboard
              </div>

              <div className="submenu-item" onClick={()=>navigate("/manage")}>
                Manage Users
              </div>

            </div>

          </div>

          <div className="menu-section">

            <div className="menu-title">Products</div>

            <div className="submenu">

              <div className="submenu-item" onClick={()=>navigate("/productdash")}>
                Product Dashboard
              </div>

              <div className="submenu-item" onClick={()=>navigate("/subscription")}>
                Subscription
              </div>

            </div>

          </div>

          <div className="menu-item active">
            Approval
          </div>

          <div className="menu-item" onClick={()=>navigate("/payment")}>
            Payment
          </div>

          <div className="menu-item" onClick={()=>navigate("/settings")}>
            Settings
          </div>

          <div className="menu-item" onClick={()=>navigate("/logs")}>
            Logs
          </div>

        </div>

        {/* CONTENT */}

        <div className="content">

          <div className="title">Approval Management</div>

          {/* XVERSE TABLE */}

          <div className="section-title">XVerse Approvals</div>

          <table>

            <thead>
              <tr>
                <th>Username</th>
                <th>Email</th>
                <th>Plan</th>
                <th>Approval Status</th>
                <th>Joined Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {xverseRequests.map((r)=>(
                <tr key={r.id}>

                  <td>{r.username}</td>
                  <td>{r.email}</td>
                  <td>{r.plan}</td>

                  <td
                    className={
                      r.status === "Approved"
                      ? "status-approved"
                      : r.status === "Denied"
                      ? "status-denied"
                      : "status-pending"
                    }
                  >
                    {r.status}
                  </td>

                  <td>{r.date}</td>

                  <td>

                    {r.status === "Pending" && (
                      <>
                        <button
                          className="approve"
                          onClick={()=>approveXverse(r.id)}
                        >
                          Approve
                        </button>

                        <button
                          className="deny"
                          onClick={()=>denyXverse(r.id)}
                        >
                          Deny
                        </button>
                      </>
                    )}

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

          {/* ENTERPRISE TABLE */}

          <div className="section-title">Enterprise Solutions Approvals</div>

          <table>

            <thead>
              <tr>
                <th>Company</th>
                <th>Email</th>
                <th>Product</th>
                <th>Approval Status</th>
                <th>Joined Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {enterpriseRequests.map((r)=>(
                <tr key={r.id}>

                  <td>{r.company}</td>
                  <td>{r.email}</td>
                  <td>{r.product}</td>

                  <td
                    className={
                      r.status === "Approved"
                      ? "status-approved"
                      : r.status === "Denied"
                      ? "status-denied"
                      : "status-pending"
                    }
                  >
                    {r.status}
                  </td>

                  <td>{r.date}</td>

                  <td>

                    {r.status === "Pending" && (
                      <>
                        <button
                          className="approve"
                          onClick={()=>approveEnterprise(r.id)}
                        >
                          Approve
                        </button>

                        <button
                          className="deny"
                          onClick={()=>denyEnterprise(r.id)}
                        >
                          Deny
                        </button>
                      </>
                    )}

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