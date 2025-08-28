import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-6">
            <nav className="d-flex">
              <ul className="m-0 p-0">
                <li>
                  <a href="#">Inicio</a>
                </li>
                <li>
                  <a href="#">Empresa</a>
                </li>
                <li>
                  <a href="#">Redes</a>
                </li>
              </ul>
            </nav>
          </div>
          <div className="col-md-6">
            <p className="copyright d-flex justify-content-end">
              &copy; 2023 Sellify
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
