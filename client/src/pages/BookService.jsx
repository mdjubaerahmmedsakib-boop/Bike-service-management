import React, { useEffect, useState } from "react";

function BookService() {
  const [services, setServices] = useState([]);

  const [serviceId, setServiceId] = useState("");
  const [bikeModel, setBikeModel] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [description, setDescription] = useState("");

  const [message, setMessage] = useState("");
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
      })
      .catch((error) => {
        console.error(error);
        setError("Unable to load services.");
      });
  }, []);

  
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      setError("Please login first before booking a service.");
      return;
    }

    if (!serviceId || !bikeModel || !bookingDate) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/bookings",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            user_id: user.id,
            service_id: serviceId,
            bike_model: bikeModel,
            booking_date: bookingDate,
            description: description,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Booking failed."
        );
      }

      setMessage("✅ Service booked successfully!");

     
      setServiceId("");
      setBikeModel("");
      setBookingDate("");
      setDescription("");

    } catch (error) {
      console.error(error);
      setError(error.message);
    }
  };

  return (
    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-7">

          <div className="card shadow">

            <div className="card-header bg-primary text-white">
              <h3 className="mb-0">
                📅 Book a Service
              </h3>
            </div>

            <div className="card-body">

             
              {message && (
                <div className="alert alert-success">
                  {message}
                </div>
              )}

              
              {error && (
                <div className="alert alert-danger">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                
                <div className="mb-3">

                  <label className="form-label">
                    Select Service
                  </label>

                  <select
                    className="form-select"
                    value={serviceId}
                    onChange={(e) =>
                      setServiceId(e.target.value)
                    }
                    required
                  >

                    <option value="">
                      -- Select a Service --
                    </option>

                    {services.map((service) => (
                      <option
                        key={service.id}
                        value={service.id}
                      >
                        {service.service_name} - ৳
                        {service.price}
                      </option>
                    ))}

                  </select>

                </div>


               
                <div className="mb-3">

                  <label className="form-label">
                    Bike Model
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your bike model"
                    value={bikeModel}
                    onChange={(e) =>
                      setBikeModel(e.target.value)
                    }
                    required
                  />

                </div>


                
                <div className="mb-3">

                  <label className="form-label">
                    Booking Date
                  </label>

                  <input
                    type="date"
                    className="form-control"
                    value={bookingDate}
                    onChange={(e) =>
                      setBookingDate(e.target.value)
                    }
                    required
                  />

                </div>


               
                <div className="mb-3">

                  <label className="form-label">
                    Problem Description
                  </label>

                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Describe your bike problem"
                    value={description}
                    onChange={(e) =>
                      setDescription(e.target.value)
                    }
                  ></textarea>

                </div>


               
                <button
                  type="submit"
                  className="btn btn-primary w-100"
                >
                  📅 Book Service
                </button>

              </form>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default BookService;