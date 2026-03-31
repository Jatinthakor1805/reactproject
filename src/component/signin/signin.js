
function Signin() {
    return (
        <>

            <div className="container mt-5">
                <div className="card p-4 shadow">
                    <h3 className="text-center mb-3">Sign in</h3>
                    <form>
                        <div className="mb-3">
                            <label htmlFor="Username" className="form-label">
                                Username
                            </label>
                            <input
                                type="name"
                                className="form-control"
                                id="Username"
                                placeholder="Username" />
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
              Sign in
            </button>
          </form>

          <div className="mt-3 text-center">
            <a href="#">New around here? Sign in</a>
            <br />
            <a href="#">Forgot password?</a>
          </div>

                </div>
            </div>

        </>
    )
}

export default Signin;