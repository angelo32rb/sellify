import { Link } from "react-router-dom";
import { GiShoppingCart } from "react-icons/gi";
import { BiDetail } from "react-icons/bi";
import SellifyLogoNuevo from "../../assets/images/SellifyLogoNuevo.png";

export default function Index() {
  return (
    <>
      <div className="nav-decoration w-100"></div>
      <nav className="navbar navbar-expand-lg custom-nav">
        <div className="container-fluid d-flex flex-row">
          <Link to="/" className="navbar-brand">
            <img
              className="img-fluid logo"
              src={SellifyLogoNuevo}
              alt="Sellify Logo"
            />
            Sellify
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link
                  to="/inicio"
                  smooth={true}
                  duration={500}
                  className="nav-link custom-nav-item"
                  aria-current="page"
                >
                  Inicio
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  to="/categorias"
                  smooth={true}
                  duration={500}
                  className="nav-link custom-nav-item"
                >
                  Categorías
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/carrito" className="nav-link custom-nav-item">
                  <GiShoppingCart className="nav-icons" />
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/detalles" className="nav-link custom-nav-item">
                  <BiDetail className="nav-icons" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
