export default function BuiltIn() {
  return (
    <section
      id="built-in"
      style={{
        background: "linear-gradient(135deg, #f8fafc, #e0e7ff)",
        padding: "120px 24px 80px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "60px",
          alignItems: "center",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "48px",
              fontWeight: 700,
              marginBottom: "32px",
              color: "#111827",
            }}
          >
            Built In-House. <br />
            <span style={{ fontWeight: 400 }}>
              Delivered with Confidence.
            </span>
          </h1>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "14px",
              marginBottom: "40px",
            }}
          >
            {[
              "Malaysian-Built",
              "Global-Grade Engineering",
              "Secure & Scalable",
              "Globally Competitive",
            ].map((item, i) => (
              <span
                key={i}
                style={{
                  padding: "20px 20px",
                  borderRadius: "999px",
                  background: "white",
                  border: "1px solid #d1fae5",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                  color: "#0F9D58",
                  fontWeight: 600,
                  fontSize: "18px",
                  letterSpacing: "0.3px",
                }}
              >
                {item}
              </span>
            ))}
          </div>

          <h2
            style={{
              fontSize: "25px",
              fontWeight: 600,
              color: "#0F9D58",
            }}
          >
            Local Talent. World-Class Delivery.
          </h2>
        </div>
      </div>
    </section>
  );
}