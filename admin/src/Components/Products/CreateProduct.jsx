import React, { useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Swal from "sweetalert2";

export default function CreateProduct() {
  const { categoryId } = useParams();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  let accountInfo = JSON.parse(window.localStorage.getItem("accountInfo"));
  let token = accountInfo.token;

  const handleSubmit = (event) => {
    event.preventDefault();

    axios
      .post(
        "https://api.sellify.vip/api/v1/create-product",
        {
          name: name,
          description: description,
          price: price,
          categoryId: categoryId,
        },
        {
          headers: { userToken: token },
        }
      )
      .then((response) => {
        if (response.data.status) {
          window.location.href = "https://admin.sellify.vip";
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
                placeholder="Camiseta hombre"
                onChange={(e) => setName(e.target.value)}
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
                placeholder="Bonita camiseta blanca"
                onChange={(e) => setDescription(e.target.value)}
                required
              ></input>
            </div>
            <div className="mb-3">
              <label htmlFor="category-route" className="form-label">
                {" "}
                Precio
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="29,99"
                onChange={(e) => setPrice(e.target.value)}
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
