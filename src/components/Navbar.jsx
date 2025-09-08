import { NavLink } from "react-router-dom";
import "./Navbar.css";
import { useTranslation } from "react-i18next";

function Navbar() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <nav className="navbar">
      <h1 className="logo">Crop Disease Detector</h1>
      <ul className="nav-links">
        <li>
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
          >
            {t("Home")}
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/upload" 
            className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
          >
            {t("Upload")}
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/history" 
            className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
          >
            {t("History")}
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/about" 
            className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
          >
            {t("About")}
          </NavLink>
        </li>
        <li>
          <select
            onChange={(e) => changeLanguage(e.target.value)}
            defaultValue={i18n.language}
            className="lang-dropdown"
          >
            <option value="en">English</option>
            <option value="hi">Hindi</option>
            <option value="mr">Marathi</option>
            <option value="tl">Tamil</option>
            <option value="bn">Bengali</option>
            <option value="ur">Urdu</option>
            <option value="raj">Rajasthani</option>
            <option value="te">Telugu</option>
            <option value="gu">Gujarati</option>
          </select>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
