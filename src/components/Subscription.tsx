import { useNavigate } from "react-router-dom";
import { useState } from "react";
import xsuite from "../assets/images/XSuite/x_logo_suite_b.png";

export default function Subscription() {

  const navigate = useNavigate();

  const [subs,setSubs] = useState([
    {company:"ABC Sdn Bhd",product:"XAssist",status:"Active",users:45,date:"12/03/2026"},
    {company:"Global Tech",product:"XHR",status:"Active",users:22,date:"09/03/2026"},
    {company:"Nova Digital",product:"XTrade",status:"Pending",users:18,date:"07/03/2026"},
    {company:"GHI Tech",product:"XMate",status:"Expired",users:18,date:"07/03/2026"},
    {company:"Siti",product:"XHR",status:"Active",users:1,date:"13/03/2026"},
    {company:"WHY Enterprise",product:"XForm",status:"Active",users:18,date:"13/03/2026"},
  ]);

  const [company,setCompany] = useState("");
  const [product,setProduct] = useState("");
  const [users,setUsers] = useState("");
  const [status,setStatus] = useState("Active");

  const addSub = (e:any) => {

    e.preventDefault();

    const newSub = {
      company,
      product,
      users:Number(users),
      status,
      date:new Date().toLocaleDateString("en-GB",{
        day:"2-digit",
        month:"2-digit",
        year:"numeric"
})
    };

    setSubs([...subs,newSub]);

    setCompany("");
    setProduct("");
    setUsers("");
  };

  return (
    <>
      <style>{`

        body{
          margin:0;
          font-family:Arial;
          background:#f3f4ff;
        }

        .layout{
          display:flex;
          min-height:100vh;
        }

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
          background:#e0e7ff;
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

        .submenu-item.active{
          background:#6366f1;
          color:white;
        }

        .content{
          flex:1;
          padding:40px;
        }

        .title{
          font-size:28px;
          font-weight:600;
          margin-bottom:30px;
        }

        .stats{
          display:grid;
          grid-template-columns:repeat(3,1fr);
          gap:20px;
          margin-bottom:40px;
        }

        .card{
          background:white;
          padding:20px;
          border-radius:12px;
          box-shadow:0 5px 12px rgba(0,0,0,0.05);
        }

        .card h3{
          font-size:14px;
          margin:0;
          color:#6b7280;
        }

        .card p{
          font-size:24px;
          font-weight:700;
          margin-top:8px;
        }

        .form{
          display:flex;
          gap:10px;
          margin-bottom:25px;
        }

        input,select{
          padding:8px;
          border:1px solid #ddd;
          border-radius:6px;
        }

        button{
          background:#6366f1;
          color:white;
          border:none;
          padding:8px 16px;
          border-radius:6px;
          cursor:pointer;
        }

        button:hover{
          background:#4f46e5;
        }

        table{
          width:100%;
          border-collapse:collapse;
          background:white;
          border-radius:12px;
          overflow:hidden;
          box-shadow:0 5px 12px rgba(0,0,0,0.05);
        }

        th,td{
          padding:14px;
          border-bottom:1px solid #eee;
          text-align:left;
        }

        th{
          background:#f9fafb;
        }

        .status-active{
          color:#16a34a;  /* green */
          font-weight:600;
        }

        .status-pending{
          color:#ca8a04;  /* yellow */
          font-weight:600;
        }

        .status-expired{
          color:#dc2626;  /* red */
          font-weight:600;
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

          {/* USER */}

          <div className="menu-section">

            <div className="menu-title">User</div>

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

          {/* PRODUCTS */}

          <div className="menu-section">

            <div className="menu-title">Products</div>

            <div className="submenu">

              <div
              className="submenu-item"
              onClick={()=>navigate("/productdash")}
              >
              Product Dashboard
              </div>

              <div
              className="submenu-item active"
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

        {/* CONTENT */}

        <div className="content">

          <div className="title">Subscription Management</div>

          {/* STATS */}

          <div className="stats">

            <div className="card">
              <h3>Total Subscriptions</h3>
              <p>{subs.length}</p>
            </div>

            <div className="card">
              <h3>Active Plans</h3>
              <p>24</p>
            </div>

            <div className="card">
              <h3>Pending Requests</h3>
              <p>6</p>
            </div>

          </div>

          {/* FORM */}

          <h3>Add Subscription</h3>

          <form className="form" onSubmit={addSub}>

            <input
            type="text"
            placeholder="Company"
            value={company}
            onChange={(e)=>setCompany(e.target.value)}
            required
            />

            <select
            value={product}
            onChange={(e)=>setProduct(e.target.value)}
            required
            >
            <option value="">Select Product</option>
            <option value="XAssist">XAssist</option>
            <option value="XDigital">XDigital</option>
            <option value="XForm">XForm</option>
            <option value="XHR">XHR</option>
            <option value="XLegal">XLegal</option>
            <option value="XMate">XMate</option>
            <option value="XTask">XTask</option>
            <option value="XTrade">XTrade</option> 
            <option value="XTrain">XTrain</option>
            <option value="XVoice">XVoice</option>
            </select>

            <select
            value={users}
            onChange={(e)=>setUsers(e.target.value)}
            required
            >
            <option value="1">User</option>
            <option value="2">Staff</option>
            </select>

            <select
            value={status}
            onChange={(e)=>setStatus(e.target.value)}
            >
              <option>Active</option>
              <option>Pending</option>
              <option>Expired</option>
            </select>

            <button type="submit">
              Add
            </button>

          </form>

          {/* TABLE */}

          <table>

            <thead>

              <tr>
                <th>Company</th>
                <th>Product</th>
                <th>Users</th>
                <th>Status</th>
                <th>Last Update</th>
              </tr>

            </thead>

            <tbody>

              {subs.map((s,index)=>(
                <tr key={index}>
                  <td>{s.company}</td>
                  <td>{s.product}</td>
                  <td>{s.users}</td>
                  <td
                    className={
                      s.status === "Active"
                        ? "status-active"
                        : s.status === "Pending"
                        ? "status-pending"
                        : "status-expired"
                    }
                  >
                    {s.status}
                  </td>
                  <td>{s.date}</td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}