import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      style={{
        minHeight: "90vh",
        background: "linear-gradient(135deg, #f8f9fa, #e3f2fd)",
        paddingTop: "70px",
      }}
    >
      <div className="container text-center">

       
        <div
          className="bg-white shadow rounded-4 p-5 mx-auto"
          style={{ maxWidth: "850px" }}
        >
          <h1 className="fw-bold mb-4">
            🏍️ Bike Service Management System 🏍️
          </h1>

          <p className="lead text-secondary mb-3">
            Welcome to our Bike Service Management System.
          </p>

          <p className="text-secondary mb-4">
            Book your bike service easily and quickly.
          </p>

          <Link
            to="/services"
            className="btn btn-primary px-4 py-2 me-3"
          >
            🔧 View Services
          </Link>

          <Link
            to="/book"
            className="btn btn-outline-dark px-4 py-2"
          >
            📅 Book Service
          </Link>
        </div>


        
        <div className="row justify-content-center mt-5">

          <div className="col-md-3 mb-3">
            <div className="bg-white shadow-sm rounded-3 p-3">
              <h5>🔧 Quality Service</h5>
              <small className="text-secondary">
                Professional bike care
              </small>
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="bg-white shadow-sm rounded-3 p-3">
              <h5>⚡ Easy Booking</h5>
              <small className="text-secondary">
                Quick and simple booking
              </small>
            </div>
          </div>

          <div className="col-md-3 mb-3">
            <div className="bg-white shadow-sm rounded-3 p-3">
              <h5>🛠️ Reliable Care</h5>
              <small className="text-secondary">
                Keep your bike healthy
              </small>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Home;