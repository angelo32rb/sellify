import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

export default function CreateCategory() {
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [categoryRoute, setCategoryRoute] = useState("");

  let accountInfo = JSON.parse(window.localStorage.getItem("accountInfo"));
  let token = accountInfo.token;

  const handleSubmit = (event) => {
    event.preventDefault();

    axios
      .post(
        "https://api.sellify.vip/api/v1/create-category",
        {
          category: category,
          description: description,
          categoryRoute: categoryRoute,
        },
        {
          headers: { userToken: token },
        }
      )
      .then((response) => {
        if (response.data.status) {
          window.location.href = "https://admin.sellify.vip/";
        } else {
          Swal.fire({
            icon: "error",
            title: "Error",
            text: response.data.message,
          });
        }
      })
      .catch((error) => {
        console.error("Error en la solicitud:", error);
      });
  };

  return (
    <div className="col-lg-12 col-md-12">
      <div className="card shadow-lg" style={{ minHeight: "485px" }}>
        <div className="card-header card-header-text">
          <h4 className="card-title">Crear categoría</h4>
        </div>
        <div className="card-content">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="category" className="form-label">
                {" "}
                Nombre
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Ropa mujer"
                onChange={(e) => setCategory(e.target.value)}
                required
              ></input>
            </div>
            <div className="mb-3">
              <label htmlFor="description" className="form-label">
                {" "}
                Descripción
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Ropa de mujeres"
                onChange={(e) => setDescription(e.target.value)}
                required
              ></input>
            </div>
            <div className="mb-3">
              <label htmlFor="category-route" className="form-label">
                {" "}
                Ruta de la categoría
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Ej: categoria-mujer"
                onChange={(e) => setCategoryRoute(e.target.value)}
                required
              ></input>
            </div>
            <input
              className="float-end btn btn-success"
              type="submit"
              value={"Crear"}
            />
          </form>
        </div>
      </div>
    </div>
  );
}
