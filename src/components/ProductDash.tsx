import { useNavigate } from "react-router-dom";
import { useState } from "react";
import xsuite from "../assets/images/XSuite/x_logo_suite_b.png";
import xassist from "../assets/images/XAssist/x_logo_assist_b.png";
import xhr from "../assets/images/XHR/x_logo_hr_b.png";
import xtrade from "../assets/images/XTrade/x_logo_trade_b.png";
import xform from "../assets/images/XForm/x_logo_form_b.png";
import xdigital from "../assets/images/XDigital/x_logo_digital_b.png";

export default function ProductDash() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([
  { name:"XAssist", status:"Active", users:45, date:"12 Mar 2026" },
  { name:"XDigital", status:"Active", users:18, date:"7 Mar 2026" },
  { name:"XForm", status:"Pending", users:18, date:"7 Mar 2026" },
  { name:"XHR", status:"Active", users:31, date:"10 Mar 2026" },
  { name:"XLegal", status:"Active", users:18, date:"7 Mar 2026" },
  { name:"XMate", status:"Active", users:22, date:"7 Mar 2026" },
  { name:"XTrade", status:"Active", users:22, date:"9 Mar 2026" },
  { name:"XTask", status:"Active", users:67, date:"7 Mar 2026" },
  { name:"XTrain", status:"Active", users:67, date:"7 Mar 2026" },
  { name:"XVision", status:"Active", users:67, date:"7 Mar 2026" },
  { name:"XVoice", status:"Active", users:67, date:"7 Mar 2026" }
]);

  const [name,setName] = useState("");
  const [status,setStatus] = useState("Active");
  const [users,setUsers] = useState("");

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

        /* PRODUCT STATS */
        .stats{
          display:grid;
          grid-template-columns: repeat(4,1fr);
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
          margin:0;
          font-size:14px;
          color:#6b7280;
        }

        .card p{
          font-size:24px;
          font-weight:700;
          margin-top:8px;
        }

        /* PRODUCT TABLE */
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
          text-align:left;
          border-bottom:1px solid #eee;
        }

        th{
          background:#f9fafb;
        }

        .most-used{
          margin:40px 0;
        }

        .most-title{
          font-size:20px;
          font-weight:600;
          margin-bottom:20px;
        }

        .product-row{
          display:flex;
          gap:25px;
        }

        .product-box{
          background:white;
          border-radius:12px;
          padding:50px;
          text-align:center;
          width:150px;
          box-shadow:0 4px 10px rgba(0,0,0,0.05);
        }

        .product-box img{
          width:170px;
          margin-bottom:10px;
        }

        .product-users{
          font-size: 18px;
          color:#374151;
          font-weight:500;
        }

      `}</style>

      <div className="layout">

        {/* SIDEBAR */}
        <div className="sidebar">

          <div className="logo">
            <img src={xsuite} alt="XSuite" style={{width:"160px"}} />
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
                className="submenu-item active"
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

        {/* CONTENT */}
        <div className="content">

          <div className="title">Product Dashboard</div>

          {/* PRODUCT STATS */}
          <div className="stats">

            <div className="card">
              <h3>Total Products</h3>
              <p>11</p>
            </div>

            <div className="card">
              <h3>Active Subscriptions</h3>
              <p>1256</p>
            </div>

            <div className="card">
              <h3>Pending Requests</h3>
              <p>13</p>
            </div>

            <div className="card">
              <h3>Revenue</h3>
              <p>$12,430</p>
            </div>
          </div>

          {/* MOST USED PRODUCTS */}
            <div className="most-used">

              <div className="most-title">
                Most Used Products
              </div>

              <div className="product-row">

                <div className="product-box">
                  <img src={xassist}/>
                  <div className="product-users">45 Users</div>
                </div>

                <div className="product-box">
                  <img src={xhr}/>
                  <div className="product-users">31 Users</div>
                </div>

                <div className="product-box">
                  <img src={xtrade}/>
                  <div className="product-users">22 Users</div>
                </div>

                <div className="product-box">
                  <img src={xform}/>
                  <div className="product-users">18 Users</div>
                </div>

                <div className="product-box">
                  <img src={xdigital}/>
                  <div className="product-users">12 Users</div>
                </div>

              </div>

            </div>

          {/* PRODUCT TABLE */}
          <table>

            <thead>
              <tr>
                <th>Product</th>
                <th>Status</th>
                <th>Users</th>
                <th>Last Update</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>XAssist</td>
                <td>Active</td>
                <td>45</td>
                <td>12 Mar 2026</td>
              </tr>

              <tr>
                <td>XDigital</td>
                <td>Active</td>
                <td>18</td>
                <td>7 Mar 2026</td>
              </tr>

              <tr>
                <td>XForm</td>
                <td>Pending</td>
                <td>18</td>
                <td>7 Mar 2026</td>
              </tr>

              <tr>
                <td>XHR</td>
                <td>Active</td>
                <td>31</td>
                <td>10 Mar 2026</td>
              </tr>

              <tr>
                <td>XLegal</td>
                <td>Active</td>
                <td>18</td>
                <td>7 Mar 2026</td>
              </tr>

              <tr>
                <td>XMate</td>
                <td>Active</td>
                <td>22</td>
                <td>7 Mar 2026</td>
              </tr>

              <tr>
                <td>XTrade</td>
                <td>Active</td>
                <td>22</td>
                <td>9 Mar 2026</td>
              </tr>

              <tr>
                <td>XTask</td>
                <td>Active</td>
                <td>67</td>
                <td>7 Mar 2026</td>
              </tr>

              <tr>
                <td>XTrain</td>
                <td>Active</td>
                <td>67</td>
                <td>7 Mar 2026</td>
              </tr>

              <tr>
                <td>XVision</td>
                <td>Active</td>
                <td>67</td>
                <td>7 Mar 2026</td>
              </tr>

              <tr>
                <td>XVoice</td>
                <td>Active</td>
                <td>67</td>
                <td>7 Mar 2026</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}