import "./Navbar.css";
import xSuite from "../assets/images/XSuite/x_logo_suite_b.png";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = [
      "products",
      "why-xsuite",
      "solutions",
      "company",
      "built-in",
      "resources",
      "contact",
    ];

    const onScroll = () => {
  const y = window.scrollY;

  // 👇 If user is near top (hero area), clear active
  if (y < 300) {
    setActiveSection("");
    return;
  }

  const scrollPosition = y + 200;

  for (let id of sections) {
    const section = document.getElementById(id);
    if (!section) continue;

    const top = section.offsetTop;
    const height = section.offsetHeight;

    if (
      scrollPosition >= top &&
      scrollPosition < top + height
    ) {
      setActiveSection(id);
      break;
    }
  }
};


    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="floating-navbar">
      <img
        src={xSuite}
        alt="XSuite Logo"
        className="navbar-logo"
        onClick={() =>
          window.scrollTo({ top: 0, behavior: "smooth" })
        }
      />

      <ul className="navbar-menu">
        <li>
          <button
            className={`nav-link ${
              activeSection === "products" ? "active" : ""
            }`}
            onClick={() =>
              document
                .getElementById("products")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            About
          </button>
        </li>

        <li>
          <button
            className={`nav-link ${
              activeSection === "why-xsuite" ? "active" : ""
            }`}
            onClick={() =>
              document
                .getElementById("why-xsuite")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Solutions
          </button>
        </li>

        <li>
          <button
            className={`nav-link ${
              activeSection === "solutions" ? "active" : ""
            }`}
            onClick={() =>
              document
                .getElementById("solutions")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Design
          </button>
        </li>

        <li>
          <button
            className={`nav-link ${
              activeSection === "built-in" ? "active" : ""
            }`}
            onClick={() =>
              document
                .getElementById("built-in")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Resources
          </button>
        </li>

        <li>
          <button
            className={`nav-link ${
              activeSection === "contact" ? "active" : ""
            }`}
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Contact Us
          </button>
        </li>
      </ul>

      <div className="navbar-actions">
        <button className="get-started">
          Request Demo
        </button>
      </div>
    </nav>
  );
}
