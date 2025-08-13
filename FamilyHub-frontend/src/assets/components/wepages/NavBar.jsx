// components/wepages/NavBar.js
import React, { useState } from "react";
import { Link as RouterLink, useNavigate, useLocation } from "react-router-dom";
import { Link as ScrollLink, animateScroll as scroll } from "react-scroll";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../../Slices/authSlice";
import { toast } from "react-toastify";
import { toggleTheme } from "../../Slices/themeSlice";

const Nav3 = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // Get auth state (now with loading)
  const { user, loading } = useSelector((state) => state.auth);
  const isAuthenticated = !!user;

  const themeMode = useSelector((state) => state.theme.mode);

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  };

  const toggleNav = () => setIsNavOpen(!isNavOpen);

  const handleLogout = () => {
    dispatch(logoutUser());
    toast.info("Logged out successfully");
    navigate("/login");
    setIsNavOpen(false);
  };

  // Protected navigation handler
  const handleNavClick = (path) => {
    return (e) => {
      e.preventDefault();
      if (!isAuthenticated) {
        toast.warn("Please register or login to continue");
        navigate("/register");
        setIsNavOpen(false);
        return;
      }
      navigate(path);
      setIsNavOpen(false);
    };
  };

  // Determine if we're on the home page (for scroll links)
  const isHomePage = location.pathname === "/";

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark fixed-top"
      style={{
        backgroundColor: "#274c77",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        zIndex: 1030,
      }}
    >
      <div className="container">
        {/* Brand */}
        <RouterLink
          className="navbar-brand fw-bold fs-3"
          style={{
            fontFamily: "Playfair Display, serif",
            color: "#fff",
            textDecoration: "none",
          }}
          to="/"
          onClick={(e) => {
            e.preventDefault();
            if (isHomePage) {
              scroll.scrollToTop();
            } else {
              navigate("/");
            }
            setIsNavOpen(false);
          }}
        >
          FamilyHub
        </RouterLink>

        {/* Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={toggleNav}
          aria-controls="navbarNav"
          aria-expanded={isNavOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div
          className={`collapse navbar-collapse ${isNavOpen ? "show" : ""}`}
          id="navbarNav"
        >
          <ul className="navbar-nav me-auto d-flex align-items-center">
            {/* Home */}
            <li className="nav-item">
              {isHomePage ? (
                <ScrollLink
                  to="home"
                  smooth={true}
                  duration={800}
                  offset={-70}
                  className="nav-link"
                  style={{ cursor: "pointer" }}
                  onClick={() => setIsNavOpen(false)}
                >
                  Home
                </ScrollLink>
              ) : (
                <RouterLink
                  to="/"
                  className="nav-link"
                  style={{ cursor: "pointer" }}
                  onClick={() => setIsNavOpen(false)}
                >
                  Home
                </RouterLink>
              )}
            </li>

            {/* Conditional: Show scroll or protected links */}
            {isHomePage ? (
              <>
                {["About", "Mission", "What We Do", "Contact", "History"].map(
                  (item) => (
                    <li className="nav-item" key={item}>
                      <ScrollLink
                        to={item.toLowerCase().replace(" ", "")}
                        smooth={true}
                        duration={800}
                        offset={-70}
                        className="nav-link"
                        style={{ cursor: "pointer" }}
                        onClick={() => setIsNavOpen(false)}
                      >
                        {item}
                      </ScrollLink>
                    </li>
                  )
                )}
              </>
            ) : (
              <>
                <li className="nav-item">
                  <RouterLink
                    to="#!"
                    className="nav-link"
                    onClick={handleNavClick("/products")}
                    style={{ cursor: "pointer" }}
                  >
                    Marketplace
                  </RouterLink>
                </li>

                <li className="nav-item">
                  <RouterLink
                    to="/family-history"
                    className="nav-link"
                    onClick={handleNavClick("/family-history")}
                    style={{ cursor: "pointer" }}
                  >
                    Family History
                  </RouterLink>
                </li>

                {/* Stories */}
                <li className="nav-item">
                  <RouterLink
                    to="#!"
                    className="nav-link"
                    onClick={handleNavClick("/stories")}
                    style={{ cursor: "pointer" }}
                  >
                    Stories
                  </RouterLink>
                </li>
              </>
            )}
          </ul>

          {/* Right Side: Auth Buttons */}
          <ul className="navbar-nav ms-auto d-flex align-items-center">
            {/* Admin Button */}
            {!loading && isAuthenticated && user?.role === "admin" && (
              <li className="nav-item">
                <RouterLink
                  to="/admindashboard"
                  className="btn btn-success btn-sm mx-2 nav-link"
                  style={{ cursor: "pointer" }}
                  onClick={() => setIsNavOpen(false)}
                >
                  Admin
                </RouterLink>
              </li>
            )}

            {/* Login / Logout */}
            <li className="nav-item">
              {loading ? (
                <span className="text-light mx-2">Loading...</span>
              ) : isAuthenticated ? (
                <button
                  className="btn btn-danger btn-sm mx-2"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              ) : (
                <RouterLink
                  to="/login"
                  className="btn btn-outline-light btn-sm mx-2"
                  onClick={() => setIsNavOpen(false)}
                >
                  Login
                </RouterLink>
              )}
            </li>

            {/* Register Button */}
            {!loading && !isAuthenticated && (
              <li className="nav-item">
                <RouterLink
                  to="/register"
                  className="btn btn-warning btn-sm"
                  onClick={() => setIsNavOpen(false)}
                >
                  Register
                </RouterLink>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Nav3;
