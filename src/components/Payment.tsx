import { useNavigate } from "react-router-dom";
import { useState } from "react";
import xsuite from "../assets/images/XSuite/x_logo_suite_b.png";

export default function Payment(){

const navigate = useNavigate();

const [payments] = useState([
{ id:1, company:"ABC Sdn Bhd", product:"XAssist", plan:"Enterprise", amount:"RM1200", method:"Card", status:"Paid", date:"12/03/2026"},
{ id:2, company:"Nova Digital", product:"XTrade", plan:"Pro", amount:"RM450", method:"FPX", status:"Pending", date:"11/03/2026"},
{ id:3, company:"GHI Tech", product:"XMate", plan:"Enterprise", amount:"RM900", method:"Card", status:"Failed", date:"10/03/2026"},
{ id:4, company:"WHY Enterprise", product:"XForm", plan:"Pro", amount:"RM300", method:"Card", status:"Paid", date:"09/03/2026"},
]);

const [filter, setFilter] = useState("All");
return(
<>
<style>{`

body{
margin:0;
font-family:Arial;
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
background:white;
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
background:#eef2ff;
}

/* CONTENT */

.content{
flex:1;
padding:40px;
}

.title{
font-size:26px;
font-weight:600;
margin-bottom:30px;
}

/* SUMMARY CARDS */

.stats{
display:grid;
grid-template-columns:repeat(4,1fr);
gap:20px;
margin-bottom:30px;
}

.stat-card{
background:white;
padding:20px;
border-radius:10px;
box-shadow:0 4px 12px rgba(0,0,0,0.05);
}

.stat-title{
font-size:13px;
color:#6b7280;
margin-bottom:6px;
}

.stat-value{
font-size:22px;
font-weight:600;
}

/* SEARCH */

.search{
margin-bottom:20px;
}

.search input{
padding:10px 14px;
width:260px;
border-radius:6px;
border:1px solid #e5e7eb;
}

/* TABLE */

table{
width:100%;
border-collapse:collapse;
background:white;
border-radius:10px;
overflow:hidden;
}

th{
background:#f3f4f6;
text-align:left;
padding:14px 18px;
font-size:14px;
color:#374151;
}

td{
padding:16px 18px;
border-bottom:1px solid #e5e7eb;
font-size:14px;
background:white;
}

tr:hover{
background:#f9fafb;
}

/* STATUS */

.status-paid{
color:#16a34a;
font-weight:600;
}

.status-pending{
color:#d97706;
font-weight:600;
}

.status-failed{
color:#dc2626;
font-weight:600;
}

/* BUTTON */

button{
padding:6px 12px;
border:none;
border-radius:6px;
cursor:pointer;
font-size:13px;
background:#6366f1;
color:white;
}

.invoice-link{
  color:#6366f1;
  text-decoration:underline;
  cursor:pointer;
  font-size:14px;
}

.invoice-link:hover{
  color:#4338ca;
}

/* FILTER */

.filters{
margin-bottom:20px;
font-size:14px;
}

.filter{
margin-right:18px;
cursor:pointer;
color:#6b7280;
}

.filter:hover{
color:#6366f1;
}

.filter.active{
color:#6366f1;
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

<div className="menu-item" onClick={()=>navigate("/approval")}>
Approval
</div>

<div className="menu-item active" onClick={()=>navigate("/payment")}>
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

<div className="title">Payment Management</div>

{/* STATS */}

<div className="stats">

<div className="stat-card">
<div className="stat-title">Total Revenue</div>
<div className="stat-value">RM 2,850</div>
</div>

<div className="stat-card">
<div className="stat-title">Successful Payments</div>
<div className="stat-value">3</div>
</div>

<div className="stat-card">
<div className="stat-title">Pending Payments</div>
<div className="stat-value">1</div>
</div>

<div className="stat-card">
<div className="stat-title">Failed Payments</div>
<div className="stat-value">1</div>
</div>

</div>

{/* SEARCH */}

<div className="search">
<input placeholder="Search company or product..." />
</div>

{/* FILTER */}

<div className="filters">

<span
className={filter === "All" ? "filter active" : "filter"}
onClick={()=>setFilter("All")}
>
All
</span>

<span
className={filter === "Paid" ? "filter active" : "filter"}
onClick={()=>setFilter("Paid")}
>
Paid
</span>

<span
className={filter === "Pending" ? "filter active" : "filter"}
onClick={()=>setFilter("Pending")}
>
Pending
</span>

<span
className={filter === "Failed" ? "filter active" : "filter"}
onClick={()=>setFilter("Failed")}
>
Failed
</span>

</div>

{/* TABLE */}

<table>

<thead>
<tr>
<th>Company</th>
<th>Product</th>
<th>Plan</th>
<th>Amount</th>
<th>Method</th>
<th>Status</th>
<th>Date</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{payments
.filter(p => filter === "All" || p.status === filter)
.map((p)=>(
<tr key={p.id}>

<td>{p.company}</td>
<td>{p.product}</td>
<td>{p.plan}</td>
<td>{p.amount}</td>
<td>{p.method}</td>

<td
className={
p.status === "Paid"
? "status-paid"
: p.status === "Pending"
? "status-pending"
: "status-failed"
}
>
{p.status}
</td>

<td>{p.date}</td>

<td>

{p.status === "Paid" && (
  <span
    className="invoice-link"
    onClick={()=>navigate("/invoice")}
  >
    View Invoice
  </span>
)}

{p.status === "Pending" && (
  <span className="invoice-link">
    Review Payment
  </span>
)}

{p.status === "Failed" && (
  <span className="invoice-link">
    Check Issue
  </span>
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