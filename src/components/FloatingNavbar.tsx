import "./FloatingNavbar.css";
import xSuite from "../assets/images/XSuite/x_logo_suite_b.png";

export default function FloatingNavbar() {
  return (
    <nav className="floating-navbar capsule">
      {/* LOGO */}
      <img src={xSuite} alt="XSuite Logo" className="navbar-logo" />

      {/* MENU */}
      <ul className="navbar-menu">
        <li>
          <button
            className="nav-link active"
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
            className="nav-link"
            onClick={() =>
              document
                .getElementById("why-xsuite")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Why XSuite
          </button>
        </li>

        <li><button className="nav-link">Solutions</button></li>
        <li><button className="nav-link">Pricing</button></li>
        <li><button className="nav-link">Company</button></li>
      </ul>

      {/* ACTIONS */}
      <div className="navbar-actions">
        <span className="signin">Sign In</span>
        <button className="get-started">Get Started →</button>
      </div>
    </nav>
  );
}
