import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Services from "./pages/Services";
import BookService from "./pages/BookService";

function App() {
  return (
    <BrowserRouter>

      <nav className="navbar navbar-dark bg-dark">
        <div className="container">

          <Link className="navbar-brand" to="/">
            🏍️ Bike Service
          </Link>

          <div>
            <Link className="btn btn-dark" to="/">
              Home
            </Link>

            <Link className="btn btn-dark" to="/services">
              Services
            </Link>

            <Link className="btn btn-dark" to="/book">
              Book Service
            </Link>

            <Link className="btn btn-dark" to="/login">
              Login
            </Link>

            <Link className="btn btn-dark" to="/register">
              Register
            </Link>

          </div>

        </div>
      </nav>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/services" element={<Services />} />

        <Route path="/book" element={<BookService />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;