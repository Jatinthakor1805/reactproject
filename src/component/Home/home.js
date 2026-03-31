import React from "react";
import "./home.css";

function Navbar({ setPage }) {
  return (
    <nav className="navbar ">
      <div className="container">
        <a className="navbar-brand" href="#">Authentication</a>

        <div>
          <button
            className="btn btn-light"
            onClick={() => setPage("signin")}
          >
            Sign In
          </button>

          <button
            className="btn btn-warning"
            onClick={() => setPage("signup")}
          >
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
