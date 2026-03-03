import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");

  // NEW STATE
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (activeTab === "signup") {
      const firstName = fullName.split(" ")[0];

      // Save user data (fake frontend storage)
      localStorage.setItem("userFirstName", firstName);
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userPassword", password);

      alert("Account created! Please log in.");

      // Clear fields
      setFullName("");
      setEmail("");
      setPassword("");

      // Switch back to login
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
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f3f4f6",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "#ffffff",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 15px 40px rgba(0,0,0,0.08)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "28px",
            fontWeight: 700,
            marginBottom: "10px",
          }}
        >
          Welcome to XSuite
        </h2>

        <p
          style={{
            textAlign: "center",
            fontSize: "14px",
            color: "#666",
            marginBottom: "30px",
          }}
        >
          Access your intelligent workspace
        </p>

        {/* TAB SWITCH */}
        <div
          style={{
            display: "flex",
            background: "#e5e7eb",
            borderRadius: "999px",
            padding: "5px",
            marginBottom: "25px",
          }}
        >
          <button
            type="button"
            onClick={() => setActiveTab("login")}
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: "999px",
              border: "none",
              cursor: "pointer",
              fontWeight: 600,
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
              flex: 1,
              padding: "10px",
              borderRadius: "999px",
              border: "none",
              cursor: "pointer",
              fontWeight: 600,
              background: activeTab === "signup" ? "#000" : "transparent",
              color: activeTab === "signup" ? "#fff" : "#000",
            }}
          >
            Sign Up
          </button>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "15px" }}
        >
          {activeTab === "signup" && (
            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              style={inputStyle}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
            required
          />

          <button
            type="submit"
            style={{
              padding: "12px",
              borderRadius: "10px",
              border: "none",
              background: "#000",
              color: "#fff",
              fontWeight: 600,
              cursor: "pointer",
              marginTop: "10px",
            }}
          >
            {activeTab === "login" ? "Log In" : "Create Account"}
          </button>
        </form>

        <button
          type="button"
          onClick={() => navigate("/XVerse")}
          style={{
            marginTop: "20px",
            background: "transparent",
            border: "none",
            color: "#666",
            cursor: "pointer",
            width: "100%",
          }}
        >
          ← Back to Pricing
        </button>
      </div>
    </section>
  );
}

const inputStyle: React.CSSProperties = {
  padding: "12px 14px",
  borderRadius: "8px",
  border: "1px solid #ddd",
  fontSize: "14px",
  outline: "none",
};