import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle, FaBars, FaTimes } from "react-icons/fa";
import { supabase } from "./lib/supabase";
import "./Navbar.css";

export default function Navbar() {

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navbarRef = useRef(null); 
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  const toggleDropdown = () => setDropdownOpen(prev => !prev);
  const closeDropdown = () => setDropdownOpen(false);

  const toggleMenu = () => setMenuOpen(prev => !prev);
  const closeMenu = () => setMenuOpen(false);

  //outside click handler for dropdown
  useEffect(() => {

  function handleClickOutside(event) {

    if (navbarRef.current && !navbarRef.current.contains(event.target)) {
      setDropdownOpen(false);
    }

  }

  document.addEventListener("mousedown", handleClickOutside);

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };

  }, []);

  // Get logged-in user
  useEffect(() => {

  // Get current user when page loads
  supabase.auth.getUser().then(({ data }) => {
    setUser(data?.user ?? null);
  });

  // Listen for login/logout changes
  const { data: listener } = supabase.auth.onAuthStateChange(
    (event, session) => {
      setUser(session?.user ?? null);
    }
  );

  return () => {
    listener.subscription.unsubscribe();
  };

  }, []);

  // Logout function
  const handleLogout = async () => {

    await supabase.auth.signOut();

    setUser(null);

    navigate("/loginform");

  };

  return (
    <header className="navbar" ref={navbarRef} > 

      <div className="logo">PetAdoption</div>

      {/* Hamburger Menu */}
      <div className="hamburger" onClick={toggleMenu}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Navigation */}
      <nav className={`navbar-menu ${menuOpen ? "active" : ""}`}>

        <Link to="/" onClick={() => { closeMenu(); closeDropdown(); }}>Home</Link>

        <Link to="/about" onClick={() => { closeMenu(); closeDropdown(); }}>About Us</Link>

        <div className="dropdown">

          <Link
            to="#"
            className="dropdown-toggle"
            onClick={(e) => {
              e.preventDefault();
              toggleDropdown();
            }}
          >
            Pets
          </Link>

          {dropdownOpen && (
            <div className="dropdown-menu">
              <Link to="/pets/dogs" onClick={() => { closeMenu(); closeDropdown(); }}>Dogs</Link>
              <Link to="/pets/cats" onClick={() => { closeMenu(); closeDropdown(); }}>Cats</Link>
              <Link to="/pets/birds" onClick={() => { closeMenu(); closeDropdown(); }}>Birds</Link>
            </div>
          )}

        </div>

        <Link to="/list-pet" onClick={() => { closeMenu(); closeDropdown(); }}>List Your Pet</Link>

        <Link to="/contact" onClick={() => { closeMenu(); closeDropdown(); }}>Contact</Link>

      </nav> 

      {/* Right Side User Section */}

      {user ? (

        <div className="profile-section">

          <FaUserCircle className="profile-icon" />

          <span className="username">
            {user.user_metadata?.username || user.email}
          </span>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>

        </div>

      ) : (

        <Link to="/loginform" className="profile-icon-link">
          <FaUserCircle className="profile-icon" />
        </Link>

      )}

    </header>
  );
} 