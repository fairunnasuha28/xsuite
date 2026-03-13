import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import WhyXSuite from "./components/WhyXSuite";
import Solutions from "./components/Solutions";
import BuiltIn from "./components/BuiltIn";
import Landing from "./components/Landing";
import Explore from "./components/Explore";
import Xverse from "./components/XVerse";
import Login from "./components/Login";
import Contact from "./components/Contact";
import Dashboard from "./components/Dashboard";
import User from "./components/User";
import ManageUsers from "./components/ManageUser";
import ProductDash from "./components/ProductDash";
import Subscription from "./components/Subscription";
import Approval from "./components/Approval";
import Payment from "./components/Payment";

import "./App.css";

/* ================= PRODUCTS ================= */
const PRODUCTS = [
  { title: "Fragmented Systems", description: "Scattered and non-cohesive tools" },
  { title: "Manual Workflows", description: "Time-consuming, slow processes" },
  { title: "Disconnected Data", description: "Siloed and unintegrated information" },
  { title: "Multiple Logins", description: "Insufficient access across platforms" },
  { title: "Limited AI Readiness", description: "Lack of tools to enable AI initiatives" },
];

/* ================= YOUR ORIGINAL LONG PAGE ================= */
function MainPage() {
  return (
    <>
      <Navbar />
      <Hero />

      <section
        id="products"
        className="bg-gray-50"
        style={{
          background: "linear-gradient(135deg, #f8fafc, #e0e7ff)",
        }}
      >
        <div
          id="products-trigger"
          style={{
            textAlign: "center",
            padding: "100px 20px 40px",
            maxWidth: "900px",
            margin: "0 auto",
          }}
        >
          <h2 style={{ fontSize: "40px", fontWeight: 700 }}>
            The Digital World Is Moving Faster Than Ever
          </h2>

          <p
            style={{
              marginTop: "16px",
              color: "#555",
              fontSize: "20px",
            }}
          >
            Many organizations still operate with disconnected and inefficient digital systems,
            slowing innovation and increasing costs.
          </p>
        </div>

        <div className="page">
          {PRODUCTS.map((product, index) => (
            <ProductCard
              key={index}
              title={product.title}
              description={product.description}
            />
          ))}
        </div>
      </section>

      <WhyXSuite />
      <Solutions />
      <BuiltIn />
      <Landing />
    </>
  );
}

/* ================= ROUTER ================= */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
      {/* YOUR FULL PAGE */}
        <Route path="/" element={<MainPage />} />
   
      {/* EXPLORE PAGE */}
      <Route path="/explore" element={<Explore />} />

      {/* XVERSE PAGE */}
      <Route path="/XVerse" element={<Xverse />} />  

      {/* LOGIN PAGE */}
      <Route path="/Login" element={<Login />} />

      {/* CONTACT US PAGE */}
      <Route path="/Contact" element={<Contact />} />

      {/* DASHBOARD PAGE */}
      <Route path="/dashboard" element={<Dashboard />} />

      {/* USER PAGE */}
      <Route path="/user" element={<User />} />

      {/* MANAGE USER PAGE */}
      <Route path="/manage" element={<ManageUsers/>} />

      {/* PRODUCT DASHBOARD PAGE */}
      <Route path="/productdash" element={<ProductDash/>} />

      {/* SUBSCRIPTION PAGE */}
      <Route path="/subscription" element={<Subscription/>} />

      {/* APPROVAL PAGE */}
      <Route path="/approval" element={<Approval/>} />

      {/* PAYMENT PAGE */}
      <Route path="/payment" element={<Payment/>} />

    </Routes>
</BrowserRouter>
  );
}
