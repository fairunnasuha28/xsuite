import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");

  // FORM STATE
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (activeTab === "signup") {
      if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
      }

      const firstName = fullName.split(" ")[0];

      localStorage.setItem("userFirstName", firstName);
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userPassword", password);

      alert("Account created! Please log in.");

      setFullName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");

      setActiveTab("login");
      return;
    }

    if (activeTab === "login") {
      const savedEmail = localStorage.getItem("userEmail");
      const savedPassword = localStorage.getItem("userPassword");

      if (email === savedEmail && password === savedPassword) {
        navigate("/dashboard");
      } else {
        alert("Invalid email or password");
      }
    }
  };

  return (
    <section style={sectionStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>Welcome to XSuite</h2>

        <p style={subtitleStyle}>
          Access your intelligent workspace
        </p>

        {/* TAB SWITCH */}
        <div style={tabContainer}>
          <button
            type="button"
            onClick={() => setActiveTab("login")}
            style={{
              ...tabButton,
              background: activeTab === "login" ? "#000" : "transparent",
              color: activeTab === "login" ? "#fff" : "#000",
            }}
          >
            Log In
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("signup")}
            style={{
              ...tabButton,
              background: activeTab === "signup" ? "#000" : "transparent",
              color: activeTab === "signup" ? "#fff" : "#000",
            }}
          >
            Sign Up
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} style={formStyle}>

          {/* FULL NAME */}
          {activeTab === "signup" && (
            <div style={fieldContainer}>
              <label style={labelStyle}>
                Full Name <span style={requiredStar}>*</span>
              </label>

              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                style={inputStyle}
                required
              />
            </div>
          )}

          {/* EMAIL */}
          <div style={fieldContainer}>
            <label style={labelStyle}>
              Email Address <span style={requiredStar}>*</span>
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
              required
            />
          </div>

          {/* PASSWORD */}
          <div style={fieldContainer}>
            <label style={labelStyle}>
              Password <span style={requiredStar}>*</span>
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={inputStyle}
              required
            />
          </div>

          {/* CONFIRM PASSWORD */}
          {activeTab === "signup" && (
            <div style={fieldContainer}>
              <label style={labelStyle}>
                Confirm Password <span style={requiredStar}>*</span>
              </label>

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                style={inputStyle}
                required
              />
            </div>
          )}

          <button type="submit" style={submitButton}>
            {activeTab === "login" ? "Log In" : "Create Account"}
          </button>
        </form>

        <button
          type="button"
          onClick={() => navigate("/XVerse")}
          style={backButton}
        >
          ← Back to Pricing
        </button>
      </div>
    </section>
  );
}

/* ---------------- STYLES ---------------- */

const sectionStyle: React.CSSProperties = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "#f3f4f6",
  padding: "20px",
};

const cardStyle: React.CSSProperties = {
  width: "100%",
  maxWidth: "420px",
  background: "#fff",
  padding: "40px",
  borderRadius: "20px",
  boxShadow: "0 15px 40px rgba(0,0,0,0.08)",
};

const titleStyle: React.CSSProperties = {
  textAlign: "center",
  fontSize: "28px",
  fontWeight: 700,
  marginBottom: "10px",
};

const subtitleStyle: React.CSSProperties = {
  textAlign: "center",
  fontSize: "14px",
  color: "#666",
  marginBottom: "30px",
};

const tabContainer: React.CSSProperties = {
  display: "flex",
  background: "#e5e7eb",
  borderRadius: "999px",
  padding: "5px",
  marginBottom: "25px",
};

const tabButton: React.CSSProperties = {
  flex: 1,
  padding: "10px",
  borderRadius: "999px",
  border: "none",
  cursor: "pointer",
  fontWeight: 600,
};

const formStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const fieldContainer: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "6px",
};

const labelStyle: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: 500,
};

const requiredStar: React.CSSProperties = {
  color: "red",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: "8px",
  border: "1px solid #ddd",
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
};

const submitButton: React.CSSProperties = {
  padding: "12px",
  borderRadius: "10px",
  border: "none",
  background: "#000",
  color: "#fff",
  fontWeight: 600,
  cursor: "pointer",
  marginTop: "10px",
};

const backButton: React.CSSProperties = {
  marginTop: "20px",
  background: "transparent",
  border: "none",
  color: "#666",
  cursor: "pointer",
  width: "100%",
};