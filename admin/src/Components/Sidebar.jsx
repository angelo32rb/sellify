import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";
import Logo from "../assets/img/logo.jpg";

export default function Sidebar() {
  const [link, setLink] = useState("");

  const location = useLocation();
  let accInfo = JSON.parse(window.localStorage.getItem("accountInfo"));
  let shopId = accInfo.tienda;

  useEffect(() => {
    axios
      .get("https://api.sellify.vip/api/v1/get-shop-link/" + shopId)
      .then((response) => {
        if (response.data.status) {
          setLink(response.data.shopName);
        }
      });
  }, [link, setLink]);

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  return (
    <>
      <div className="body-overlay"></div>

      <nav id="sidebar">
        <div className="sidebar-header">
          <h3>
            <img src={Logo} className="img-fluid" alt="Logo" />
            <span>Sellify - Admin</span>
          </h3>
        </div>
        <ul className="list-unstyled components">
          <li className={isActive("/")}>
            <Link to={"/"} className="dashboard">
              <i className="material-icons">dashboard</i>
              <span>Inicio</span>
            </Link>
          </li>
          <li className={isActive("/shop")}>
            <Link to={"/shop"} className="dashboard">
              <i className="material-icons">shopping_cart</i>
              <span>Tienda</span>
            </Link>
          </li>
          <li className={isActive("/orders")}>
            <Link to={"/orders"} className="dashboard">
              <i className="material-icons">receipt</i>
              <span>Pedidos</span>
            </Link>
          </li>
          <li className={isActive("/stats")}>
            <Link to={"/stats"} className="dashboard">
              <i className="material-icons">bar_chart</i>
              <span>Estadísticas</span>
            </Link>
          </li>
          <li className={isActive("/support")}>
            <Link to={"/support"} className="dashboard">
              <i className="material-icons">headset_mic</i>
              <span>Soporte</span>
            </Link>
          </li>
          <li className={isActive("/settings")}>
            <Link
              onClick={(e) => {
                e.preventDefault();
                window.localStorage.removeItem("accountInfo");
                window.location.href = "https://sellify.vip";
              }}
              className="dashboard"
            >
              <i className="material-icons">exit_to_app</i>
              <span>Cerrar sesión</span>
            </Link>
          </li>
          <li className="m-3">
            <a
              className="dashboard btn btn-success shadow-lg"
              onClick={(e) => {
                e.preventDefault();
                window.open(link, "_blank");
              }}
            >
              Visitar tienda
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}
