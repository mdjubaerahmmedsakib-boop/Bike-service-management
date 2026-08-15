function Home() {
  return (
    <div>

      {/* Hero Section */}
      <div className="container text-center mt-5">

        <h1 className="display-4 fw-bold">
          Bike Service Management System
        </h1>

        <p className="lead mt-3">
          Easy and reliable bike service booking system.
        </p>

        <a href="/services" className="btn btn-primary btn-lg mt-3">
          View Services
        </a>

      </div>


      {/* Features */}
      <div className="container mt-5">

        <div className="row">

          <div className="col-md-4 mb-3">
            <div className="card text-center h-100">
              <div className="card-body">

                <h3>🔧</h3>

                <h5 className="card-title">
                  Professional Service
                </h5>

                <p className="card-text">
                  Get professional bike servicing.
                </p>

              </div>
            </div>
          </div>


          <div className="col-md-4 mb-3">
            <div className="card text-center h-100">
              <div className="card-body">

                <h3>📅</h3>

                <h5 className="card-title">
                  Easy Booking
                </h5>

                <p className="card-text">
                  Book your service online easily.
                </p>

              </div>
            </div>
          </div>


          <div className="col-md-4 mb-3">
            <div className="card text-center h-100">
              <div className="card-body">

                <h3>🏍️</h3>

                <h5 className="card-title">
                  Bike Care
                </h5>

                <p className="card-text">
                  Keep your bike in perfect condition.
                </p>

              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Home;