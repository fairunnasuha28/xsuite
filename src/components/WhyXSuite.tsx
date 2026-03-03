export default function WhyXSuite() {
  return (
    <section
      id="why-xsuite"
      style={{
        padding: "120px 24px",
        background: "linear-gradient(135deg, #f8fafc, #e0e7ff)",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {/* ================= WHY XSUITE ================= */}
        <div style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "50px", fontWeight: 700 }}>
            X Suite Core Platform
          </h2>

          <p
            style={{
              marginTop: "10px",
              color: "#555",
              fontSize: "20px",
              maxWidth: "700px",
              marginInline: "auto",
            }}
          >
            All X Suite products are built on a shared, governed platform layer that 
            ensures a seamless experience and enterprise-grade trust
          </p>
        </div>

        {/* WHY CARDS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "24px",
            marginTop: "60px",
          }}
        >
          {[
            {
              title: "Single Sign-On",
              desc: "One login, access everything",
            },
            {
              title: "Multi-Tenancy & Role Govenrnance",
              desc: "Built for individuals to governments",
            },
            {
              title: "Subscription & Entitlement Control ",
              desc: "Flexible adoption at scale",
            },
            {
              title: "Unified Dashboard Workspace",
              desc: "One platform, all services",
            },
            {
              title: "APIs & Integration Layer ",
              desc: "Ready for enterprise connectivity",
            },
            {
              title: "Security, Compliance & Audit Logging ",
              desc: "Trust built into every interaction",
            }
            ].map((item, i) => (
              <div key={i} className="glass-card">
              <h3>{item.title}</h3>
              <p className="card-desc">{item.desc}</p>
              </div>
          ))}
        </div>

        {/* ================= DELIVERY MODELS ================= */}
        <div style={{ marginTop: "120px", textAlign: "center" }}>
          <h2 style={{ fontSize: "44px", fontWeight: 700 }}>
            Flexible Delivery Models
          </h2>
        </div>

        <div className="company-grid">
          {[
            ["☁️", "SaaS Subscription", "Plug-and-play access via XVerse"],
            ["🏷️", "White Label Solutions", "Standard customisation for organisation"],
            ["🧵", "Full Tailored Projects", "Build-to-spec enterprise transformation"],
          ].map(([icon, title, desc]) => (
            <div key={title} className="glass-card left">
              <div style={{ fontSize: "28px" }}>{icon}</div>
              <h4>{title}</h4>
              <p>{desc}</p>
            </div>
          ))}
        </div>

        {/* ================= PLAN SECTION ================= */}
        <div style={{ marginTop: "120px", textAlign: "center" }}>
          <h2
            style={{
              fontSize: "42px",
              fontWeight: 700,
              marginBottom: "70px",
              color: "#2f3e4e",
            }}
          >
            What X Suite Enables
          </h2>
        </div>

        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div className="plan-grid">
          <div className="glass-card">Faster AI adoption</div>
          <div className="glass-card">Reduced cost</div>
          <div className="glass-card">Seamless user experience</div>
        <div>

        </div>
          <div className="glass-card">Smarter workflows</div>
          <div className="glass-card">Enterprise scalability</div>
          <div></div>
        </div>

          <div style={{ marginTop: "30px", textAlign: "center" }}>
            <div className="kpi-box">Future KPI placeholder</div>
          </div>
        </div>
      </div>

      {/* ================= SHARED STYLES ================= */}
      <style>
        {`
          .glass-card {
            padding: 28px;
            border-radius: 20px;
            background: #ffffffcc;
            backdrop-filter: blur(6px);
            border: 1px solid rgba(255,255,255,0.4);
            box-shadow: 0 10px 25px rgba(0,0,0,0.08);
            transition: transform 0.25s ease, box-shadow 0.25s ease;
            text-align: center;
            font-weight: 600;
            font-size: 18px;
          }

          .glass-card.left {
            text-align: left;
          }

          .glass-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 20px 40px rgba(0,0,0,0.12);
          }

          .company-grid {
            display: grid;
            grid-template-columns: repeat(3, 280px);
            justify-content: center;
            gap: 32px;
            margin: 60px auto 0;
          }

         .plan-grid {
            display: grid;
            grid-template-columns: repeat(6, 1fr);
            gap: 30px;
          }

        .plan-grid .glass-card {
            grid-column: span 2;
          }

          .kpi-box {
            width: 420px;
            margin: 0 auto;
            padding: 16px;
            border-radius: 14px;
            background: #ffffffcc;
            backdrop-filter: blur(6px);
            box-shadow: 0 8px 18px rgba(0,0,0,0.08);
            font-weight: 500;
            font-size: 20px;
            color: #445566;
          }

          @media (max-width: 900px) {
            .company-grid {
              grid-template-columns: repeat(2, 260px);
            }

            .plan-grid {
              grid-template-columns: 1fr;
            }
          }

          @media (max-width: 600px) {
            .company-grid {
              grid-template-columns: 1fr;
            }

            .plan-row {
              flex-direction: column;
              align-items: center;
            }
          }

            .glass-card h3 {
            font-size: 25px;
            margin-bottom: 12px;
          }

            .card-desc {
            font-size: 18px;
            color: #555;
            font-weight: 500;
          }
        `}
      </style>
    </section>
  );
}