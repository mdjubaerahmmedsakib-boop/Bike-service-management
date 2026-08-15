import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [user, setUser] = useState(null);

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [bookingData, setBookingData] = useState({
    service_id: "",
    bike_model: "",
    booking_date: "",
    description: "",
  });

  // Load backend and services
  useEffect(() => {
    fetch("http://localhost:5000/")
      .then((response) => response.text())
      .then((data) => setMessage(data))
      .catch(() => setMessage("Backend connection failed"));

    loadServices();
  }, []);

  // Get services
  function loadServices() {
    fetch("http://localhost:5000/api/services")
      .then((response) => response.json())
      .then((data) => setServices(data))
      .catch((error) => console.log(error));
  }

  // Register
  function handleRegister(e) {
    e.preventDefault();

    fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(registerData),
    })
      .then((response) => response.json())
      .then((data) => {
        alert(data.message);

        if (data.userId) {
          setRegisterData({
            name: "",
            email: "",
            password: "",
          });
        }
      })
      .catch(() => alert("Registration failed"));
  }

  // Login
  function handleLogin(e) {
    e.preventDefault();

    fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(loginData),
    })
      .then((response) => response.json())
      .then((data) => {
        alert(data.message);

        if (data.user) {
          setUser(data.user);

          setLoginData({
            email: "",
            password: "",
          });

          loadBookings(data.user.id);
        }
      })
      .catch(() => alert("Login failed"));
  }

  // Load user's bookings
  function loadBookings(userId) {
    fetch(`http://localhost:5000/api/bookings/user/${userId}`)
      .then((response) => response.json())
      .then((data) => setBookings(data))
      .catch((error) => console.log(error));
  }

  // Create booking
  function handleBooking(e) {
    e.preventDefault();

    if (!user) {
      alert("Please login first");
      return;
    }

    const booking = {
      user_id: user.id,
      service_id: bookingData.service_id,
      bike_model: bookingData.bike_model,
      booking_date: bookingData.booking_date,
      description: bookingData.description,
    };

    fetch("http://localhost:5000/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(booking),
    })
      .then((response) => response.json())
      .then((data) => {
        alert(data.message);

        if (data.booking_id) {
          setBookingData({
            service_id: "",
            bike_model: "",
            booking_date: "",
            description: "",
          });

          loadBookings(user.id);
        }
      })
      .catch(() => alert("Booking failed"));
  }

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand fs-4">
            🏍️ Bike Service Management
          </span>
        </div>
      </nav>

      {/* Home */}
      <div className="container mt-5">
        <div className="text-center">
          <h1 className="display-5 fw-bold">
            Bike Service Management System
          </h1>

          <p className="lead">
            Manage your bike service easily.
          </p>

          <div className="alert alert-success mt-4">
            <strong>Backend Response:</strong>
            <br />
            {message}
          </div>
        </div>

        {/* Register and Login */}
        <div className="row mt-5">
          {/* Register */}
          <div className="col-md-6 mb-4">
            <div className="card shadow">
              <div className="card-header bg-primary text-white">
                <h4 className="mb-0">👤 Register</h4>
              </div>

              <div className="card-body">
                <form onSubmit={handleRegister}>
                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Full Name"
                    value={registerData.name}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        name: e.target.value,
                      })
                    }
                    required
                  />

                  <input
                    type="email"
                    className="form-control mb-3"
                    placeholder="Email"
                    value={registerData.email}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        email: e.target.value,
                      })
                    }
                    required
                  />

                  <input
                    type="password"
                    className="form-control mb-3"
                    placeholder="Password"
                    value={registerData.password}
                    onChange={(e) =>
                      setRegisterData({
                        ...registerData,
                        password: e.target.value,
                      })
                    }
                    required
                  />

                  <button className="btn btn-primary w-100">
                    Register
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Login */}
          <div className="col-md-6 mb-4">
            <div className="card shadow">
              <div className="card-header bg-success text-white">
                <h4 className="mb-0">🔐 Login</h4>
              </div>

              <div className="card-body">
                <form onSubmit={handleLogin}>
                  <input
                    type="email"
                    className="form-control mb-3"
                    placeholder="Email"
                    value={loginData.email}
                    onChange={(e) =>
                      setLoginData({
                        ...loginData,
                        email: e.target.value,
                      })
                    }
                    required
                  />

                  <input
                    type="password"
                    className="form-control mb-3"
                    placeholder="Password"
                    value={loginData.password}
                    onChange={(e) =>
                      setLoginData({
                        ...loginData,
                        password: e.target.value,
                      })
                    }
                    required
                  />

                  <button className="btn btn-success w-100">
                    Login
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Logged in user */}
        {user && (
          <div className="alert alert-info shadow">
            <h5>Welcome, {user.name}! 👋</h5>
            <p className="mb-1">
              <strong>Email:</strong> {user.email}
            </p>
            <p className="mb-0">
              <strong>Role:</strong> {user.role}
            </p>
          </div>
        )}

        {/* Services */}
        <div className="mt-5">
          <h2 className="text-center mb-4">
            🔧 Available Services
          </h2>

          <div className="row">
            {services.map((service) => (
              <div className="col-md-4 mb-4" key={service.id}>
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <h4 className="card-title">
                      {service.service_name}
                    </h4>

                    <p className="card-text">
                      {service.description}
                    </p>

                    <h5 className="text-success">
                      Price: {service.price} BDT
                    </h5>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Booking Form */}
        <div className="card shadow mt-5 mb-5">
          <div className="card-header bg-dark text-white">
            <h3 className="mb-0">📅 Book a Service</h3>
          </div>

          <div className="card-body">
            <form onSubmit={handleBooking}>
              <label className="form-label">
                Select Service
              </label>

              <select
                className="form-select mb-3"
                value={bookingData.service_id}
                onChange={(e) =>
                  setBookingData({
                    ...bookingData,
                    service_id: e.target.value,
                  })
                }
                required
              >
                <option value="">
                  -- Select a Service --
                </option>

                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.service_name} - {service.price} BDT
                  </option>
                ))}
              </select>

              <label className="form-label">
                Bike Model
              </label>

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Example: Suzuki GSX-R150"
                value={bookingData.bike_model}
                onChange={(e) =>
                  setBookingData({
                    ...bookingData,
                    bike_model: e.target.value,
                  })
                }
                required
              />

              <label className="form-label">
                Booking Date
              </label>

              <input
                type="date"
                className="form-control mb-3"
                value={bookingData.booking_date}
                onChange={(e) =>
                  setBookingData({
                    ...bookingData,
                    booking_date: e.target.value,
                  })
                }
                required
              />

              <label className="form-label">
                Problem Description
              </label>

              <textarea
                className="form-control mb-3"
                rows="4"
                placeholder="Describe your bike problem..."
                value={bookingData.description}
                onChange={(e) =>
                  setBookingData({
                    ...bookingData,
                    description: e.target.value,
                  })
                }
              ></textarea>

              <button className="btn btn-dark btn-lg">
                Book Service
              </button>
            </form>
          </div>
        </div>

        {/* My Bookings */}
        {user && (
          <div className="mb-5">
            <h2 className="text-center mb-4">
              📋 My Bookings
            </h2>

            {bookings.length === 0 ? (
              <div className="alert alert-warning">
                No bookings found.
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-bordered table-striped">
                  <thead className="table-dark">
                    <tr>
                      <th>ID</th>
                      <th>Service ID</th>
                      <th>Bike Model</th>
                      <th>Date</th>
                      <th>Description</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {bookings.map((booking) => (
                      <tr key={booking.id}>
                        <td>{booking.id}</td>
                        <td>{booking.service_id}</td>
                        <td>{booking.bike_model}</td>
                        <td>{booking.booking_date}</td>
                        <td>{booking.description}</td>
                        <td>
                          <span className="badge bg-warning text-dark">
                            {booking.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white text-center p-3">
        <p className="mb-0">
          © 2026 Bike Service Management System
        </p>
      </footer>
    </div>
  );
}

export default App;