function BookService() {
  return (
    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-7">

          <div className="card shadow">

            <div className="card-header bg-warning">
              <h3>📅 Book a Service</h3>
            </div>

            <div className="card-body">

              <label className="mb-2">
                Select Service
              </label>

              <select className="form-control mb-3">

                <option>Full Service</option>
                <option>Engine Check</option>
                <option>Oil Change</option>
                <option>Brake Service</option>
                <option>Chain Service</option>

              </select>

              <label className="mb-2">
                Bike Model
              </label>

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Enter bike model"
              />

              <label className="mb-2">
                Booking Date
              </label>

              <input
                type="date"
                className="form-control mb-3"
              />

              <label className="mb-2">
                Problem Description
              </label>

              <textarea
                className="form-control mb-3"
                placeholder="Describe your bike problem"
                rows="4"
              ></textarea>

              <button className="btn btn-warning w-100">
                Book Service
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default BookService;