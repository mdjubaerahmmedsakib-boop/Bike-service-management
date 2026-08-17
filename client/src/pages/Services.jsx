import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/services")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load services");
        }

        return response.json();
      })
      .then((data) => {
        setServices(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setError("Unable to load services");
        setLoading(false);
      });
  }, []);

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">
        🔧 Available Services
      </h2>

      {loading && (
        <div className="text-center">
          <p>Loading services...</p>
        </div>
      )}

      {error && (
        <div className="alert alert-danger text-center">
          {error}
        </div>
      )}

      <div className="row">

        {services.map((service) => (
          <div
            className="col-md-4 mb-4"
            key={service.id}
          >

            <div className="card shadow p-3 h-100">

              <h4>{service.service_name}</h4>

              <p>
                {service.description}
              </p>

              <h5>
                ৳{service.price}
              </h5>

              <Link
                to="/book"
                className="btn btn-primary mt-2"
              >
                📅 Book Service
              </Link>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Services;