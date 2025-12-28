import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import "./App.css";

import Contact from "./Components/Contact";
import Notfound from "./Components/Notfound";
import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";
import data from "./Components/Products";
import { Home, HomeIntro } from "./Components/Home";
import { ServicesIntro, Services } from "./Components/Services";
import servdata from "./Components/Service_product";

const App = () => {
  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<>
            <HomeIntro />
          <div className="container  mt-4 p-3 ">
        <div className="row">
          {data.map((val) => (
            <div key={val.id} className="col-lg-3 mb-4">
              <div className="map border border-warning rounded  p-3 bg-white">
                <Home h1={val.h1} b={val.b} img={val.img} />
              </div>
            </div>
          ))}
        </div>
      </div>
          </>} />

          <Route
            path="/Services"
            element={
              <>
                <ServicesIntro />
                <div className="container  mt-4 p-3">
                  <div className="row">
                    {servdata.map((val) => (
                      <div key={val.id} className="col-lg-6 mb-4">
                        <div className=" h map border border-warning rounded p-3 > ">
                          <Services
                            service={val.service}
                            image={val.image}
                            duration={val.duration}
                            warranty={val.warranty}
                            description={val.description}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            }
          />
          <Route path="/Contact" element={<Contact />} />

          <Route path="*" element={<Notfound />} />
        </Routes>
      </Router>

 

      {/* <div className="container border border-warning mt-4 p-3">
        <div className="row">
          {data.map((val) => (
            <div key={val.id} className="col-lg-3 mb-4">
              <div className="map border border-primary rounded p-3">
                <Home h1={val.h1} b={val.b} img={val.img} />
              </div>
            </div>
          ))}
        </div>
      </div> */}

      <Footer />
    </>
  );
};

export default App;
