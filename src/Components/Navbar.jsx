import { NavLink } from "react-router-dom";
import "../App.css";

const Navbar = () => {
  return (
    <>
      <nav className="navbar  navbar-expand-lg   border-warning border-bottom  border-2 fixed-top mb-5 " id="bg"  >
        <div className="container-fluid ">
          <img className="logo" src="./assets/carlogo.png" alt="car image" />
          
          <h4 className=" fw-bold mt-2 text-warning" id="name">Motorly</h4>

          <button
            className="navbar-toggler border border-warning rounded"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
            
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav  gap-6">
              <li className="nav-item">
                <NavLink to="/"
                className="text-decoration-none text-warning"
                >Home</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/Services" className="text-decoration-none text-warning">Services</NavLink>
              </li>
              <li className="nav-item ">
                <NavLink to="/Contact" className="text-decoration-none text-warning">
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
