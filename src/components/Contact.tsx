import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Contact() {
  const navigate = useNavigate();
  const [inquiry, setInquiry] = useState("");

  const btnStyle = {
    padding: "10px 18px",
    borderRadius: "12px",
    border: "1px solid #ddd",
    background: "#f5f5f3",
    cursor: "pointer",
    fontSize: "14px",
  };

  const activeBtnStyle = {
    ...btnStyle,
    background: "#000",
    color: "#fff",
    border: "1px solid #000",
  };

  const inputStyle = {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #ddd",
    marginBottom: "20px",
    fontSize: "15px",
  };

  return (
    <section
      style={{
        minHeight: "100vh",
        background: "#f5f5f3",
        padding: "100px 20px",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        
        {/* HEADER */}
        <h1
          style={{
            fontSize: "72px",
            fontWeight: 600,
            marginBottom: "20px",
            letterSpacing: "-1px",
          }}
        >
          Contact Sales
        </h1>

        <p
          style={{
            fontSize: "20px",
            color: "#555",
            maxWidth: "700px",
            lineHeight: "1.6",
            marginBottom: "80px",
          }}
        >
          Speak with our XSuite team to explore enterprise solutions,
          custom integrations, security enhancements, and scalable AI
          infrastructure tailored to your organization.
        </p>

        {/* FORM CARD */}
        <div
          style={{
            background: "#ffffff",
            padding: "60px",
            borderRadius: "24px",
            boxShadow: "0 20px 50px rgba(0,0,0,0.05)",
            maxWidth: "700px",
          }}
        >
          <label
            style={{
              display: "block",
              marginBottom: "20px",
              fontWeight: 600,
            }}
          >
            What can we help you with? *
          </label>

          {/* BUTTON OPTIONS */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
              marginBottom: "30px",
            }}
          >
            <button
              onClick={() => setInquiry("contact")}
              style={inquiry === "contact" ? activeBtnStyle : btnStyle}
            >
              Contact Sales
            </button>

            <button
              onClick={() => setInquiry("rate")}
              style={inquiry === "rate" ? activeBtnStyle : btnStyle}
            >
              Increase Rate Limits
            </button>

            <button
              onClick={() => setInquiry("invoice")}
              style={inquiry === "invoice" ? activeBtnStyle : btnStyle}
            >
              Monthly Invoicing
            </button>

            <button
              onClick={() => setInquiry("support")}
              style={inquiry === "support" ? activeBtnStyle : btnStyle}
            >
              Product Support
            </button>

            <button
            onClick={() => setInquiry("security")}
            style={inquiry === "security" ? activeBtnStyle : btnStyle}
            >
              Security & Compliance
            </button>

            <button
            onClick={() => setInquiry("business")}
            style={inquiry === "business" ? activeBtnStyle : btnStyle}
            >
              Business Associate Agreement
            </button>
          </div>

          {/* DYNAMIC FIELDS */}
          {inquiry === "contact" && (
            <>
              <input placeholder="First name" style={inputStyle} />
              <input placeholder="Last name" style={inputStyle} />
              <input placeholder="Business email" style={inputStyle} />
              <input placeholder="Phone number" style={inputStyle} />
              <input placeholder="Company or organization name" style={inputStyle} />
              <textarea
                placeholder="Please share a bit about why you're contacting us and how XSuite team can support you"
                style={{
                    width: "100%",
                    padding: "16px",
                    borderRadius: "12px",
                    border: "1px solid #ddd",
                    marginBottom: "20px",
                    fontSize: "16px",
                    fontFamily: "inherit",
                    minHeight: "120px",
                    resize: "vertical",
                }} />
            </>
          )}

          {inquiry === "rate" && (
            <>
              <input placeholder="First name" style={inputStyle} />
              <input placeholder="Last name" style={inputStyle} />
              <input placeholder="Business email" style={inputStyle} />
              <input placeholder="Company or organization name" style={inputStyle} />
              <input placeholder="XSuite Organization ID" style={inputStyle} />
              <input placeholder=" Rate limit you requesting" style={inputStyle} />
            </>
          )}

          {inquiry === "invoice" && (
            <>
              <input placeholder="First name" style={inputStyle} />
              <input placeholder="Last name" style={inputStyle} />
              <input placeholder="Business email" style={inputStyle} />
              <input placeholder="Company or organization name" style={inputStyle} />
              <input placeholder="XSuite Organization ID" style={inputStyle} />
              <input placeholder="Billing email" style={inputStyle} />
            </>
          )}

          {inquiry === "support" && (
            <p style={{ marginBottom: "20px", color: "#555" }}>
              Please visit our {" "}
              <a
              href="/support"
              style={{
                textDecoration: "underline",
                color: "#000",
                fontWeight: 500,}}
                >
                Support Center
                </a> {" "}
                for product-related help.
            </p>
          )}

          {inquiry === "security" && (
            <>
              <input placeholder="First name" style={inputStyle} />
              <input placeholder="Last name" style={inputStyle} />
              <input placeholder="Business email" style={inputStyle} />
              <input placeholder="Company or organization name" style={inputStyle} />
              <input placeholder="XSuite Organization ID" style={inputStyle} />
              <input placeholder="Billing email" style={inputStyle} />
            </>
          )}

          {inquiry === "business" && (
            <>
              <input placeholder="Signer first name" style={inputStyle} />
              <input placeholder="Signer last name" style={inputStyle} />
              <input placeholder="Business email" style={inputStyle} />
              <input placeholder="Company or organization name" style={inputStyle} />
              <input placeholder="XSuite Organization ID" style={inputStyle} />
              <textarea
                placeholder="Please share your use case"
                style={{
                    width: "100%",
                    padding: "16px",
                    borderRadius: "12px",
                    border: "1px solid #ddd",
                    marginBottom: "20px",
                    fontSize: "16px",
                    fontFamily: "inherit",
                    minHeight: "120px",
                    resize: "vertical",
                }} />
                </>
            )}

          {/* SUBMIT BUTTON */}
          <button
            style={{
              padding: "14px 28px",
              borderRadius: "12px",
              border: "none",
              background: "#000",
              color: "#fff",
              fontWeight: 600,
              cursor: "pointer",
              fontSize: "16px",
              marginTop: "10px",
            }}
          >
            Submit
          </button>
        </div>

        {/* BACK BUTTON */}
        <button
          onClick={() => navigate(-1)}
          style={{
            marginTop: "40px",
            background: "transparent",
            border: "none",
            color: "#555",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          ← Back
        </button>
      </div>
    </section>
  );
}