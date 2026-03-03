import { useNavigate } from "react-router-dom";
export default function Solutions() {
  const navigate = useNavigate();
  const solutions = [
    {
      title: "Individuals",
      desc: "Personal productivity and AI assistance",
      icon: "👤",
    },
    {
      title: "Small & Medium-sized Enterprise (SME)",
      desc: "Scalable tools for growing business",
      icon: "🏪",
    },
    {
      title: "Corporations",
      desc: "Enterprise-ready digital acceleration",
      icon: "🏦",
    },
    {
      title: "Enterprises & Government",
      desc: "National-scale platforms",
      icon: "🏛️",
    },
  ];

  return (
    <section
      id="solutions"
      style={{
        padding: "120px 24px",
        background: "linear-gradient(135deg, #f8fafc, #e0e7ff)",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >

        {/* Title */}
        <h1
          style={{
            fontSize: "44px",
            fontWeight: 700,
            color: "#0F9D58",
          }}
        >
          Designed for Everyone
        </h1>

        <h2
          style={{
            color: "#555",
            maxWidth: "600px",
            margin: "16px auto",
            fontSize: "20px",
            fontWeight: 500,
          }}
        >
          Ready for Every Industry
        </h2>
      </div>

      {/* ===================== 4-CARD GRID ===================== */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "70px auto 0",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "24px",
        }}
      >
        {solutions.map((item, i) => (
          <div key={i} className="solutions-card">
            <div className="icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>

      {/* ===================== LARGE CARDS ===================== */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "90px auto 0",
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "32px",
        }}
      >
        {/* XVERSE CARD */}
        <div className="large-card">
          <div className="card-header">
            <h3 className="main-title">🌍 XVerse Solutions</h3>
            <h4 className="sub-title">Public & Business AI Services</h4>
            <p className="card-desc">
              Public SaaS solutions designed for individuals, SMEs, and
              corporations, delivering intelligent AI-powered tools for daily
              work and business operations.
            </p>
          </div>

          <ul className="module-list">
            <li>
              <strong>XMate</strong> – AI Companion
            </li>
            <li>
              <strong>XLegal</strong> – Legal & Document Intelligence
            </li>
            <li>
              <strong>XHR</strong> – Workforce and HR assistance
            </li>
            <li>
              <strong>XForm</strong> – Smart documentation tools
            </li>
            <li>
              <strong>XTrain</strong> – Learning & Enablement
            </li>
            <li>
              <strong>XTask</strong> – Productivity & Automation
            </li>
          </ul>
          <div className="card-footer">
          <button
              className="hero-btn secondary"
              onClick={() => navigate("/xverse")}
            >
            Start with XVerse
            </button>
        </div>

        </div>

        {/* ENTERPRISE CARD */}
        <div className="large-card">
          <div className="card-header">
            <h3 className="main-title">🏢 Enterprise Solutions</h3>
            <h4 className="sub-title">
              Industry & National Platforms
            </h4>
            <p className="card-desc">
              Mission-critical platforms architected for enterprises,
              governments, and entire industries.
            </p>
          </div>

          <ul className="module-list">
            <li>
              <strong>XTrade</strong> – Digital Trade & Clearance
            </li>
            <li>
              <strong>XDigital</strong> – Transformation Backbone
            </li>
            <li>
              <strong>XAssist</strong> – AI Concierge & Avatar
            </li>
            <li>
              <strong>XVision</strong> – AI Vision & Analytics
            </li>
            <li>
              <strong>XVoice</strong> – AI Voice Agent
            </li>
          </ul>
          <div className="card-footer">
          <button 
          className="secondary-btn"
          onClick={()=>navigate("/contact")}
          >
            Contact Us
          </button>
      </div>
      </div>
      </div>

      {/* ===================== STYLES ===================== */}
      <style>
        {`
        .solutions-card {
          padding: 30px;
          border-radius: 18px;
          background: #ffffff;
          border: 1px solid #e5e7eb;
          text-align: left;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .solutions-card .icon {
          font-size: 26px;
        }

        .solutions-card h3 {
          margin-top: 18px;
          font-size: 18px;
          font-weight: 600;
        }

        .solutions-card p {
          margin-top: 8px;
          font-size: 15px;
          color: #6b7280;
        }

        .solutions-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(79, 70, 229, 0.15);
          border-color: #c7d2fe;
        }

        .large-card {
          padding: 50px 48px;
          border-radius: 22px;
          background: linear-gradient(135deg, #ffffff, #eef2ff);
          border: 1px solid #e5e7eb;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .card-header {
          text-align: center;
          margin-bottom: 30px;
        }

        .main-title {
          font-size: 24px;
          font-weight: 700;
          margin-bottom: 6px;
          color: #111827;
        }

        .sub-title {
          font-size: 16px;
          font-weight: 600;
          color: #0F9D58;
          margin-bottom: 14px;
        }

        .card-desc {
          font-size: 15px;
          line-height: 1.6;
          color: #374151;
          max-width: 85%;
          margin: 0 auto;
        }

        .module-list {
          list-style: none;
          padding: 0;
          margin: 0;
          text-align: left;
          font-size: 30px;

        }

        .module-list li {
          margin-bottom: 14px;
          font-size: 15px;
          color: #374151;
          line-height: 1.5;
          position: relative;
          padding-left: 18px;
        }

        .module-list li::before {
          content: "•";
          position: absolute;
          left: 0;
          color: #0F9D58;
          font-weight: bold;
        }

        .large-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 30px 60px rgba(79, 70, 229, 0.18);
        }
          .card-footer {
          margin-top: 30px;
          display: flex;
          justify-content: center;
        }

        .primary-btn {
          padding: 10px 22px;
          border-radius: 8px;
          border: none;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          background: #0F9D58;
          color: white;
          transition: all 0.3s ease;
        }

        .primary-btn:hover {
          background: #0c7c45;
          transform: translateY(-2px);
        }

        .secondary-btn {
          padding: 14px 28px;
          border-radius: 999px;
          border: none;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          background: #2563eb;
          color: white;
          transition: all 0.3s ease;
          background: transparent;
                border: 2px solid #1e3a8a;
                color: #1e3a8a;
        }

        .secondary-btn:hover {
          background: #1d4ed8;
          color: white;
          transform: translateY(-2px);
        }

                `}
              </style>
            </section>
          );
        }
