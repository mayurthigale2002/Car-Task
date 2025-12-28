import "../App.css";

const Footer = () => {
  return (
    <>
      <div className="footer mb-0">
        <div className="container-fluid mt-5 bg-white text-black  border-top border-3 border-warning">
          <div className="row">
            <div className="col-md-3 mt-2 bg-white ">
              <div className="card border-0">
                <div className="card-header border-0  text-warning">
                  <h4>
                    <b>Address :</b>
                  </h4>
                </div>
                <ul className="list-group list-group-flush d-flex ">
                  <li className="list-group-item border-0 ">
                    {" "}
                    <i className="fa-solid fa-location-dot"></i> Location
                  </li>
                  <li className="list-group-item border-0 ">
                    {" "}
                    <i className="fa-solid fa-phone-volume"></i> Call +91
                    8600832098
                  </li>
                  <li className="list-group-item border-0 ">
                    {" "}
                    <i className="fa-solid fa-envelope"></i> mayur@gmail.com
                  </li>
                  <li className="list-group-item border-0 ">
                    <i className="fa-brands fa-twitter"></i>
                    <i className="fa-brands fa-facebook"></i>
                    <i className="fa-brands fa-linkedin"></i>
                    <i className="fa-brands fa-instagram"></i>
                    <i className="fa-brands fa-whatsapp"></i>
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-md-3 mt-2">
              <div className="card border-0">
                <div className="card-header border-0  text-warning">
                  <h4>
                    <b>Links :</b>
                  </h4>
                </div>
                <ul className="list-group list-group-flush ">
                  <li className="list-group-item border-0 ">Home</li>
                  <li className="list-group-item border-0 ">About</li>
                  <li className="list-group-item border-0 ">Services</li>
                  <li className="list-group-item border-0 ">Contact Us</li>
                </ul>
              </div>
            </div>

            <div className="col-md-6 mt-2">
              <div className="card border-0">
                <div className="card-header border-0 text-warning">
                  <h4>
                    <b>Company Info :</b>
                  </h4>
                </div>
                <div className="card-body">
                  <p>
                    Our platform delivers accurate, trusted, and up-to-date
                    automotive information, helping users explore car models,
                    compare features, and make confident purchase decisions. We
                    are committed to providing a seamless and reliable
                    experience with comprehensive details, expert insights, and
                    user-focused guidance for every stage of your car-buying
                    journey.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Footer;
