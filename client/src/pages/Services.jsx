import { useEffect, useState } from "react";

function Services() {

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetch("http://localhost:5000/api/services")
      .then((response) => response.json())
      .then((data) => {

        setServices(data);
        setLoading(false);

      })
      .catch((error) => {

        console.log(error);
        setLoading(false);

      });

  }, []);


  if (loading) {
    return (
      <div className="container text-center mt-5">
        <h3>Loading services...</h3>
      </div>
    );
  }


  return (
    <div className="container mt-5">

      <h1 className="text-center mb-4">
        Our Services
      </h1>


      <div className="row">

        {services.map((service) => (

          <div className="col-md-4 mb-4" key={service.id}>

            <div className="card h-100 shadow-sm">

              <div className="card-body">

                <h4 className="card-title">
                  {service.name}
                </h4>

                <p className="card-text">
                  {service.description}
                </p>

                <h5 className="text-primary">
                  ৳ {service.price}
                </h5>

                <button className="btn btn-primary mt-2">
                  Book Now
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Services;