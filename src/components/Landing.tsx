import { useNavigate } from "react-router-dom";


export default function Landing() {
   const navigate = useNavigate();
  return (
    <>
      {/* INTERNAL CSS */}
      <style>
        {`
          .outline-btn {
            background: transparent;
            border: 2px solid #16a34a;
            padding: 16px 32px;
            border-radius: 999px;
            font-size: 18px;
            font-weight: 600;
            color: #16a34a;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .outline-btn:hover {
            background: #16a34a;
            color: white;
            transform: translateY(-2px);
          }

          .outline-btn-blue {
            border: 2px solid #2563eb;
            color: #2563eb;
          }

          .outline-btn-blue:hover {
            background: #2563eb;
            color: white;
          }
        `}
      </style>

      <section
        id="contact"
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #f8fafc, #e0e7ff)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "100px 20px 40px 20px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <h1
            style={{
              fontSize: "60px",
              fontWeight: 700,
              marginBottom: "30px",
              color: "#111827",
            }}
          >
            X Suite
          </h1>

          <h2
            style={{
              fontSize: "30px",
              fontWeight: 500,
              color: "#2f3642",
            }}
          >
            The AI Unified Digital Platform for Everyone
          </h2>

          <div
            style={{
              fontSize: "25px",
              lineHeight: 1.8,
              color: "#4b5563",
              marginBottom: "60px",
            }}
          >
            <div>Industry-wide transformation</div>
            <div>ASEAN-ready digital expansion</div>
            <div>National AI ecosystem enablement</div>
          </div>

          {/* BUTTONS */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            <button 
              className="outline-btn"
              onClick={() => navigate("/xverse")}
              >
              Start with XVerse
            </button>

            <button className="outline-btn outline-btn-blue">
              Partner With Us
            </button>

            <button 
              className="outline-btn outline-btn-blue"
              onClick={()=>navigate("/contact")}
              >
              Contact the Team
            </button>
          </div>
        </div>

        {/* FOOTER */}
        <div
          style={{
            marginTop: "80px",
            fontSize: "14px",
            color: "#6b7280",
          }}
        >
          <div style={{ marginBottom: "17px" }}>
            © 2024 X Suite. All rights reserved
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "25px",
              flexWrap: "wrap",
              fontSize: "18px",
            }}
          >
            <span>About</span>
            <span>Solutions</span>
            <span>Enterprise</span>
            <span>Careers</span>
            <span>Support</span>
          </div>
        </div>
      </section>
    </>
  );
}
