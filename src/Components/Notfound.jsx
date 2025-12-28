import "../App.css";
import { NavLink } from "react-router-dom";

const Notfound = () => {
  return (
    <>
      {/* <h1>My page Notfound..</h1> */}

      <div className="container mt-5 ">
        <div className="row">
          <div className="col-md-12 mt-5">
            <div className="notpagebox">
              <h1 className="text-center text-danger">4 0 4</h1>
              <h2 className="text-warning text-center m-4">Page Not Found</h2>
              <p className="text-white">
                The page you are looking for cannot be found. It may have been
                removed, renamed, or is temporarily unavailable. Sometimes links
                break, pages move, or the address might be typed incorrectly.
                Please check the URL and try again.!
              </p>
              <NavLink to="/" className="text-decoration-none">
                <button className="btn btn-warning d-block mx-auto mb-4 text-decoration-none">
                  Go to Home
                </button>
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Notfound;
