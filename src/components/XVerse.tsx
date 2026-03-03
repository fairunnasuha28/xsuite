import { useState } from "react";
import { useNavigate } from "react-router-dom";
import xsuite from "../assets/images/XSuite/x_logo_suite_b.png";
import xdigital from "../assets/images/XDigital/x_logo_digital_b.png";
import xtrade from "../assets/images/XTrade/x_logo_trade_b.png";
import xassist from "../assets/images/XAssist/x_logo_assist_b.png";
import xvision from "../assets/images/XVision/x_logo_vision_b.png";
import xvoice from "../assets/images/XVoice/x_logo_voice_b.png";

export default function Xverse() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("individual");

  const plans = [
    {
      title: "Basic",
      price: "MYR 0",
      desc: "Free for everyone",
      features: [
        "Chat on web, iOS, Android",
        "Generate code",
        "Write and edit content",
        "Analyze text and images",
        "Search the web",
      ],
    },
    {
      title: "Plus",
      price: "MYR 49",
      desc: "For casual use",
      features: [
        "Everything in Basic",
        "Faster response speed",
        "Priority support",
        "More usage limits",
        "Advanced AI tools",
      ],
    },
    {
      title: "Pro",
      price: "MYR 99",
      desc: "For productivity",
      features: [
        "Everything in Pro",
        "Highest performance AI",
        "Unlimited projects",
        "Team collaboration",
        "Advanced analytics",
      ],
    },
    {
      title: "Ultra",
      price: "MYR 199",
      desc: "Full power access",
      features: [
        "Everything in Max",
        "Dedicated support",
        "Enterprise-grade security",
        "Custom integrations",
        "API access",
      ],
    },
  ];

  return (
    <section style={{ background: "#f3f4f6", padding: "80px 20px" }}>
      
      {/* LOGO BACK BUTTON */}
      <button
        onClick={() => navigate("/")}
        style={{
          position: "fixed",
          top: "30px",
          left: "40px",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          zIndex: 1000,
        }}
      >
        <img src={xsuite} alt="XSUITE" style={{ height: "50px" }} />
      </button>

      {/* EXPLORE BUTTON */}
      <button onClick={() => navigate("/explore")} className="explore-btn">
        Explore XSuite
      </button>

      <style>
        {`
        .explore-btn {
          position: fixed;
          top: 30px;
          right: 40px;
          padding: 12px 26px;
          border-radius: 999px;
          border: 2px solid #16a34a;
          background: transparent;
          color: #16a34a;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          z-index: 1000;
          transition: all 0.3s ease;
        }

        .explore-btn:hover {
          background: #16a34a;
          color: #ffffff;
        }

        .enterprise-logos {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 50px;
          margin: 40px 0 50px 0;
          flex-wrap: wrap;
        }

        .enterprise-logo {
          height: 60px;
          object-fit: contain;
          transition: all 0.3s ease;
        }
        `}
      </style>

      <div style={{ width: "90%", padding: "0 80px", margin: "0 auto" }}>
        
        {/* TITLE */}
        <h2
          style={{
            textAlign: "center",
            fontSize: "60px",
            fontWeight: 700,
            marginBottom: "40px",
          }}
        >
          Pricing
        </h2>

        {/* TAB SWITCH */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "60px",
          }}
        >
          <div
            style={{
              display: "flex",
              background: "#e5e7eb",
              borderRadius: "999px",
              padding: "6px",
              gap: "6px",
            }}
          >
            <button
              onClick={() => setActiveTab("individual")}
              style={{
                padding: "10px",
                borderRadius: "999px",
                border: "none",
                cursor: "pointer",
                fontSize: "20px",
                fontWeight: 600,
                background:
                  activeTab === "individual" ? "#000" : "transparent",
                color:
                  activeTab === "individual" ? "#fff" : "#000",
              }}
            >
              XVerse
            </button>

            <button
              onClick={() => setActiveTab("enterprise")}
              style={{
                padding: "10px 24px",
                borderRadius: "999px",
                border: "none",
                cursor: "pointer",
                fontSize: "20px",
                fontWeight: 600,
                background:
                  activeTab === "enterprise" ? "#000" : "transparent",
                color:
                  activeTab === "enterprise" ? "#fff" : "#000",
              }}
            >
              Enterprise Solutions
            </button>
          </div>
        </div>

        {/* ================= INDIVIDUAL ================= */}
        {activeTab === "individual" && (
          <>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "30px",
                alignItems: "stretch",
              }}
            >
              {plans.map((plan, index) => (
                <div
                  key={index}
                  style={{
                    background: "#ffffff",
                    padding: "30px",
                    borderRadius: "16px",
                    boxShadow: "0 8px 20px rgba(0,0,0,0.06)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <h4 style={{ textAlign: "center", color: "#0F9D58" }}>
                      {plan.title}
                    </h4>
                    <div style={{ textAlign: "center", fontWeight: 700 }}>
                      {plan.price}
                    </div>
                    <p style={{ textAlign: "center", color: "#666" }}>
                      {plan.desc}
                    </p>

                    <ul style={{ listStyle: "none", padding: 0 }}>
                      {plan.features.map((feature, i) => (
                        <li key={i}>✓ {feature}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => navigate("/login")}
                    style={{
                      padding: "12px",
                      border: "none",
                      borderRadius: "10px",
                      background: "#000",
                      color: "#fff",
                      cursor: "pointer",
                      width: "100%",
                      fontWeight: 600,
                    }}
                  >
                    Try XVerse
                  </button>
                </div>
              ))}
            </div>

            {/* ✅ DISCLAIMER ONLY FOR INDIVIDUAL */}
            <p
              style={{
                marginTop: "50px",
                textAlign: "center",
                fontSize: "14px",
                color: "#666",
                maxWidth: "800px",
                marginLeft: "auto",
                marginRight: "auto",
                lineHeight: "1.6",
              }}
            >
              * Prices are billed monthly. Taxes may apply. Features and usage limits vary by plan.
            </p>
          </>
        )}

        {/* ================= ENTERPRISE ================= */}
          {activeTab === "enterprise" && (
            <>
              <div
                style={{
                  background: "#ffffff",
                  padding: "20px 80px",
                  borderRadius: "20px",
                  boxShadow: "0 15px 40px rgba(0,0,0,0.08)",
                  maxWidth: "900px",
                  margin: "0 auto",
                  textAlign: "center",
                }}
              >
                <h3>Built for Enterprise</h3>
                <h4 style={{ color: "#16a34a" }}>
                  Industry & National Platforms
                </h4>

                <p style={{ color: "#555" }}>
                  XVerse integrates all XSuite solutions into a scalable digital
                  infrastructure designed for teams and large organizations.
                </p>

                <div className="enterprise-logos">
                  {[xassist, xdigital, xtrade, xvision, xvoice].map(
                    (logo, index) => (
                      <img
                        key={index}
                        src={logo}
                        alt={`enterprise-${index}`}
                        className="enterprise-logo"
                      />
                    )
                  )}
                </div>

                <button
                  onClick={() => navigate("/contact")}
                  style={{
                    padding: "14px 28px",
                    border: "none",
                    borderRadius: "10px",
                    background: "#000",
                    color: "#fff",
                    cursor: "pointer",
                    fontWeight: 600,
                    fontSize: "18px",
                  }}
                >
                  Contact Us
                </button>
              </div>

              {/* ENTERPRISE DISCLAIMER */}
              <p
                style={{
                  marginTop: "50px",
                  textAlign: "center",
                  fontSize: "14px",
                  color: "#666",
                  maxWidth: "800px",
                  marginLeft: "auto",
                  marginRight: "auto",
                  lineHeight: "1.6",
                }}
              >
                * Prices are billed monthly. Taxes may apply. Features and usage limits vary by plan.
              </p>
            </>
          )}
                </div>
              </section>
            );
          }