import xassist from "../assets/images/XAssist/x_logo_assist_b.png";
import xdigital from "../assets/images/XDigital/x_logo_digital_b.png";
import xform from "../assets/images/XForm/x_logo_form_b.png";
import xhr from "../assets/images/XHR/x_logo_hr_b.png";
import xlegal from "../assets/images/XLegal/x_logo_legal_b.png";
import xmate from "../assets/images/XMate/x_logo_mate_b.png";
import xtask from "../assets/images/XTask/x_logo_task_b.png"
import xtrain from "../assets/images/XTrain/x_logo_train_b.png";
import xtrade from "../assets/images/XTrade/x_logo_trade_b.png";
import xvision from "../assets/images/XVision/x_logo_vision_b.png";
import xvoice from "../assets/images/XVoice/x_logo_voice_b.png";
import xsuite from "../assets/images/XSuite/x_logo_suite_b.png";

import { useNavigate } from "react-router-dom";

export default function Products() {
  const navigate = useNavigate();
  const sectionStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "60px",
    maxWidth: "1100px",
    margin: "0 auto",
    flexWrap: "wrap" as const,
  };

  const logoStyle = {
    flex: "0 0 250px",
    textAlign: "center" as const,
  };

  const textStyle = {
    flex: "1",
    minWidth: "300px",
  };

  const divider = (
    <div
      style={{
        height: "1px",
        background: "#e5e7eb",
        maxWidth: "1100px",
        margin: "80px auto",
      }}
    />
  );

  return (
    <section
      style={{
        padding: "120px 24px",
        background: "#f3f4ff",
      }}
    >
      {/* ===== PAGE HEADER ===== */}
      <div
      style={{
      textAlign: "center",
      marginBottom: "80px",
      }}
    >
    <h1
      style={{
      fontSize: "42px",
      fontWeight: 700,
      letterSpacing: "1px",
      marginBottom: "12px",
      color: "#1e3a8a",
    }}
    >
    XSUITE PRODUCTS
    </h1>

  <div
    style={{
      width: "80px",
      height: "4px",
      margin: "0 auto",
      borderRadius: "2px",
    }}
  />
</div>

      {/* XSUITE LOGO BACK BUTTON */} 
      <button onClick={() => navigate(-1)} 
      style={{ 
        position: "fixed", 
        top: "30px", 
        left: "40px", 
        background: "transparent", 
        border: "none", 
        cursor: "pointer", 
        zIndex: 1000, }} > 
        <img src={xsuite} alt="XSUITE" 
        style={{ height: "45px" }} />
      </button>

      {/* START XVERSE BUTTON */}
      <button
        onClick={() => navigate("/xverse")}
        className="start-btn"
      >
        Get Started
      </button>

      <style>
          {`
          .start-btn {
            position: fixed;
            top: 30px;
            right: 40px;
            padding: 10px 30px;
            background: transparent;
            color: #16a34a;
            border: 2px solid #16a34a;
            border-radius: 999px;
            cursor: pointer;
            font-size: 16px;
          }

          .start-btn:hover {
            background: #16a34a;
            color: white;
            transform: translateY(-2px);
          }
          `}
      </style>
      
      {/* ===== XASSIST ===== */}
      <div style={sectionStyle}>
        <div style={logoStyle}>
          <img src={xassist} alt="XAssist Logo" style={{ width: "350px" }} />
        </div>
        <div style={textStyle}>
          <h2 style={{ fontSize: "32px", marginBottom: "16px" }}>
            XAssist — AI Concierge & Avatar
          </h2>
          <p style={{ lineHeight: "1.8", marginBottom: "16px", color: "#555" }}>
            XAssist delivers next-generation service interaction through chatbots, AI avatars, 
            and intelligent concierge experiences. Built for enterprise and government environments, 
            it enhances engagement while maintaining compliance and governance.
          </p>
          <p style={{ fontWeight: 600 }}>
            ✨ Serve customers better, automate support, and elevate digital experience.
          </p>
        </div>
      </div>

      {divider}

      {/* ===== XDIGITAL ===== */}
      <div style={sectionStyle}>
        <div style={logoStyle}>
          <img src={xdigital} alt="XDigital Logo" style={{ width: "350px" }} />
        </div>
        <div style={textStyle}>
          <h2 style={{ fontSize: "32px", marginBottom: "16px" }}>
            XDigital — The Backbone of Digital Transformation
          </h2>
          <p style={{ lineHeight: "1.8", marginBottom: "16px", color: "#555" }}>
            XDigital provides the foundation enterprises need to modernise systems, govern transformation, 
            and scale innovation. Designed for long-term adoption, it powers structured evolution across 
            industries and institutions.
          </p>
          <p style={{ fontWeight: 600 }}>
            ✨ Build once. Transform continuously. Scale with confidence.
          </p>
        </div>
      </div>

      {divider}

      {/* ===== XFORM ===== */}
      <div style={sectionStyle}>
        <div style={logoStyle}>
          <img src={xform} alt="XForm Logo" style={{ width: "350px" }} />
        </div>
        <div style={textStyle}>
          <h2 style={{ fontSize: "32px", marginBottom: "16px" }}>
            XForm — Intelligent Documentation, Done in Minutes
          </h2>
          <p style={{ lineHeight: "1.8", marginBottom: "16px", color: "#555" }}>
            Say goodbye to repetitive paperwork. XForm automates form creation and document workflows 
            with AI-driven structure and speed. Seamlessly integrated across X Suite, it helps you 
            produce better documents with fewer errors.
          </p>
          <p style={{ fontWeight: 600 }}>
            ✨ Create faster, streamline processes, and boost productivity instantly.
          </p>
        </div>
      </div>

      {divider}

      {/* ===== XHR ===== */}
      <div style={sectionStyle}>
        <div style={logoStyle}>
          <img src={xhr} alt="XHR Logo" style={{ width: "350px" }} />
        </div>
        <div style={textStyle}>
          <h2 style={{ fontSize: "32px", marginBottom: "16px" }}>
            XHR — Smarter Workforce & HR Support
          </h2>
          <p style={{ lineHeight: "1.8", marginBottom: "16px", color: "#555" }}>
            XHR brings AI-powered assistance into the heart of workforce operations. Support onboarding, 
            HR policies, and employee guidance with role-based governance designed for organisations of any size.
          </p>
          <p style={{ fontWeight: 600 }}>
            ✨ Reduce admin burden, improve responsiveness, and empower your people.
          </p>
        </div>
      </div>

      {divider}

      {/* ===== XLEGAL ===== */}
      <div style={sectionStyle}>
        <div style={logoStyle}>
          <img src={xlegal} alt="XLegal Logo" style={{ width: "350px" }} />
        </div>
        <div style={textStyle}>
          <h2 style={{ fontSize: "32px", marginBottom: "16px" }}>
            XLegal — Legal Intelligence
          </h2>
          <p style={{ lineHeight: "1.8", marginBottom: "16px", color: "#555" }}>
            XLegal transforms complex legal processes into simple, efficient
            workflows powered by AI-driven automation.
          </p>
          <p style={{ fontWeight: 600 }}>
            ✨ Accelerate legal processing with confidence, accuracy, and trust built in.
          </p>
        </div>
      </div>

      {divider}

      {/* ===== XMATE ===== */}
      <div style={sectionStyle}>
        <div style={logoStyle}>
          <img src={xmate} alt="XMate Logo" style={{ width: "350px" }} />
        </div>
        <div style={textStyle}>
          <h2 style={{ fontSize: "32px", marginBottom: "16px" }}>
            XMate — Your AI Companion for Work & Life
          </h2>
          <p style={{ lineHeight: "1.8", marginBottom: "16px", color: "#555" }}>
            Meet XMate, your always-on AI partner designed to help you move faster, think more clearly, 
            and stay ahead. Whether you’re drafting documents, summarising meetings, or seeking guidance, 
            XMate adapts through persona-driven intelligence built for real professional roles.
          </p>
          <p style={{ fontWeight: 600 }}>
            ✨ Work smarter, not harder — with AI that feels personal, helpful, and always ready.
          </p>
        </div>
      </div>

      {divider}

      {/* ===== XTRADE ===== */}
      <div style={sectionStyle}>
        <div style={logoStyle}>
          <img src={xtrade} alt="XTrade Logo" style={{ width: "350px" }} />
        </div>
        <div style={textStyle}>
          <h2 style={{ fontSize: "32px", marginBottom: "16px" }}>
            XTrade — Digital Trade & Clearance at National Scale
          </h2>
          <p style={{ lineHeight: "1.8", marginBottom: "16px", color: "#555" }}>
            XTrade modernises trade facilitation, compliance, and clearance workflows through secure, 
            integrated digital platforms. Built for industry ecosystems and government readiness, 
            it delivers transparency, speed, and control.
          </p>
          <p style={{ fontWeight: 600 }}>
            ✨ Move trade faster, smarter, and more connected than ever before.
          </p>
        </div>
      </div>

      {divider}

      {/* ===== XTASK ===== */}
      <div style={sectionStyle}>
        <div style={logoStyle}>
          <img src={xtask} alt="XTaskLogo" style={{ width: "350px" }} />
        </div>
        <div style={textStyle}>
          <h2 style={{ fontSize: "32px", marginBottom: "16px" }}>
            XTask — Productivity & Automation for Teams
          </h2>
          <p style={{ lineHeight: "1.8", marginBottom: "16px", color: "#555" }}>
            XTask keeps work moving. Coordinate tasks, automate workflows, and improve execution visibility 
            with intelligent support built for scalable organisational productivity.
          </p>
          <p style={{ fontWeight: 600 }}>
            ✨ Clearer workflows, faster delivery, better outcomes — every day.
          </p>
        </div>
      </div>

      {divider}

      {/* ===== XTRAIN ===== */}
      <div style={sectionStyle}>
        <div style={logoStyle}>
          <img src={xtrain} alt="XTrain Logo" style={{ width: "350px" }} />
        </div>
        <div style={textStyle}>
          <h2 style={{ fontSize: "32px", marginBottom: "16px" }}>
            XTrain — Learning That Scales with Your Workforce
          </h2>
          <p style={{ lineHeight: "1.8", marginBottom: "16px", color: "#555" }}>
            XTrain is built to accelerate upskilling and continuous learning through AI-enhanced journeys. 
            From individuals to enterprises, it supports guided training paths, knowledge reinforcement, 
            and workforce readiness.
          </p>
          <p style={{ fontWeight: 600 }}>
            ✨ Future-proof your talent with smarter learning and faster growth.
          </p>
        </div>
      </div>

      {divider}

      {/* ===== XVISION ===== */}
      <div style={sectionStyle}>
        <div style={logoStyle}>
          <img src={xvision} alt="XVision Logo" style={{ width: "350px" }} />
        </div>
        <div style={textStyle}>
          <h2 style={{ fontSize: "32px", marginBottom: "16px" }}>
            XVision — AI Vision & Analytics for Intelligent Operations
          </h2>
          <p style={{ lineHeight: "1.8", marginBottom: "16px", color: "#555" }}>
            XVision unlocks computer vision and AI analytics for monitoring, automation, and decision intelligence. 
            Designed for regulated and enterprise environments, it turns visual data into actionable insights.
          </p>
          <p style={{ fontWeight: 600 }}>
            ✨ See more, automate more, and make smarter decisions in real time.
          </p>
        </div>
      </div>

      {divider}

      {/* ===== XVOICE ===== */}
      <div style={sectionStyle}>
        <div style={logoStyle}>
          <img src={xvoice} alt="XVoice Logo" style={{ width: "350px" }} />
        </div>
        <div style={textStyle}>
          <h2 style={{ fontSize: "32px", marginBottom: "16px" }}>
            XVoice — Enterprise Voice AI That Responds Naturally
          </h2>
          <p style={{ lineHeight: "1.8", marginBottom: "16px", color: "#555" }}>
            XVoice brings voice-enabled AI to hotlines, service automation, and customer engagement. 
            Whether standalone or integrated with XAssist, it enables natural, secure, scalable voice interaction.
          </p>
          <p style={{ fontWeight: 600 }}>
            ✨ Reduce call workloads, improve response speed, and modernise voice services.
          </p>
        </div>
      </div>



    </section>
  );
}