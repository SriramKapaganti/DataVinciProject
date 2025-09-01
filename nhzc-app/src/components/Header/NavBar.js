import { Link } from "react-router-dom";
import { GoPerson } from "react-icons/go";
import { IoSearch } from "react-icons/io5";
import { IoBagOutline } from "react-icons/io5";
import "./index.css";

const NavBar = () => {
  return (
    <div className="nav-container">
      <nav className="Nav-Bar">
        <div className="caption-section">
          <div className="Manuka-caption">
            <h2 className="head-caption">WHICH MANUKA IS FOR ME?</h2>
          </div>
          <div className="Menu">
            <Link to="" className="option">
              Shop
            </Link>
            <Link to="" className="option">
              Explore
            </Link>
          </div>
        </div>
        <div className="App-Title">
          <Link to="" className="Title-Link">
            <img
              src="https://res.cloudinary.com/dv0gjez7m/image/upload/v1756619956/Screenshot_2025-08-31_112520_cijqcq.png"
              alt="Logo"
              className="App-Logo"
            />
            <h1 className="Title">NEW ZEALAND HONEY CO.</h1>
          </Link>
        </div>
        <div className="Menu-info">
          <Link to="" className="option">
            About
          </Link>
          <Link to="" className="option">
            Rewards
          </Link>
          <Link to="" className="option">
            Contact
          </Link>
        </div>
        <Link className="icon-option">
          <GoPerson className="icon" />
        </Link>
        <Link className="icon-option">
          <IoSearch className="icon" />
        </Link>
        <Link className="icon-option">
          <IoBagOutline className="icon" />
        </Link>
      </nav>
    </div>
  );
};

export default NavBar;
