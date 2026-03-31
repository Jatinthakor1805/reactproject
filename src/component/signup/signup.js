import 'bootstrap/dist/css/bootstrap.min.css';

function Signup() {
  return (
    <>
      <div className="container mt-5">
        <div className="card p-4 shadow">
          <h3 className="text-center mb-3">Sign up</h3>

          <form>
           <div className="mb-3">
              <label htmlFor="Username" className="form-label">
                Username
              </label>
              <input
                type="name"
                className="form-control"
                id="Username"
                placeholder="Username"
              />
            </div>

              <div className="mb-3">
              <label htmlFor="Phone Number" className="form-label">
                Phone Number
              </label>
              <input
                type="Number"
                className="form-control"
                id="Phone Number"
                placeholder="Enter your Phone Number"
              />
            </div>
        

            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email address
              </label>
              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="Enter your email address"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                type="password"
                className="form-control"
                id="password"
                placeholder="Password"
              />
            </div>

            <div className="mb-3 form-check">
              <input
                type="checkbox"
                className="form-check-input"
                id="remember"
              />
              <label className="form-check-label" htmlFor="remember">
                Remember me
              </label>
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Sign up
            </button>
          </form>

          <div className="mt-3 text-center">
            <a href="#">New around here? Sign up</a>
            <br />
            <a href="#">Forgot password?</a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Signup;