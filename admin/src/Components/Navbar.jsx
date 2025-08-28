import React from "react";

export default function Navbar() {
  return (
    <div className="top-navbar ">
      <nav className="navbar navbar-expand-lg rounded-start">
        <div className="container-fluid ">
          <button
            type="button"
            id="sidebarCollapse"
            className="d-xl-block d-lg-block d-md-mone d-none"
          >
            <span className="material-icons">menu</span>
          </button>

          <a className="navbar-brand" href="#">
            {" "}
            Sellify - Administración
          </a>

          <button
            className="d-inline-block d-lg-none more-button"
            type="button"
            data-toggle="collapse"
            data-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="material-icons p-2">menu</span>
          </button>

          <div
            className="collapse navbar-collapse d-lg-block d-xl-block d-sm-none d-md-none d-none"
            id="navbarSupportedContent"
          ></div>
        </div>
      </nav>
    </div>
  );
}
