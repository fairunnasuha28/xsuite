import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <>
      <style>{`
        .hero-section {
          padding: 120px 40px;
          background: linear-gradient(135deg, #f8fafc, #e0e7ff);
        }

        .hero-content {
          max-width: 1100px;
          margin: 0 auto;
        }

        .hero-buttons {
          margin-top: 30px;
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }

        .hero-demo {
          margin-top: 20px;
        }

        .hero-btn {
          padding: 14px 28px;
          font-size: 16px;
          font-weight: 600;
          border-radius: 999px;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        /* PRIMARY */
        .hero-btn.primary {
        background: transparent;
        border: 2px solid #0F9D58;
        color: #0F9D58;
        }

        .hero-btn.primary:hover {
        background: #0F9D58;
        color: white;
        transform: translateY(-2px);
        }


        /* SECONDARY */
        .hero-btn.secondary {
          background: transparent;
          border: 2px solid #0F9D58;
          color: #0F9D58;
        }

        .hero-btn.secondary:hover {
          background: #0F9D58;
          color: white;
        }

        /* TERTIARY */
        .hero-btn.tertiary {
        background: transparent;
        border: 2px solid #1e3a8a;
        color: #1e3a8a;
        }

        .hero-btn.tertiary:hover {
        background: #1e3a8a;
        color: white;
        transform: translateY(-2px);
        }
      `}</style>

      <section id="hero" className="hero-section">
        <div className="hero-content">
          <h1 style={{ fontSize: "64px", fontWeight: 800, lineHeight: 1.1 }}>
            AI Unified Digital Platform
          </h1>

          <h3
            style={{
              marginTop: 24,
              fontSize: "24px",
              fontWeight: 600,
              color: "#0F9D58",
            }}
          >
            Local Talent. World-Class Delivery.
          </h3>

          <p
            style={{
              marginTop: 16,
              fontSize: "20px",
              color: "#555",
            }}
          >
            One platform. Many solutions.
          </p>

          <div className="hero-buttons">
            <button
              className="hero-btn primary"
              onClick={() => navigate("/explore")}
            >
              Explore XSuite
            </button>

            <button
              className="hero-btn secondary"
              onClick={() => navigate("/xverse")}
            >
            Start with XVerse
            </button>

          </div>

          <div className="hero-demo">
            <button className="hero-btn tertiary">
              Request Demo
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
