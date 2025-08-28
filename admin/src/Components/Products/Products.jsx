import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import DataTable from "react-data-table-component";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  let accountInfo = JSON.parse(window.localStorage.getItem("accountInfo"));
  let token = accountInfo.token;
  let shopId = accountInfo.tienda;

  const deleteProduct = (id) => {
    axios
      .delete("https://api.sellify.vip/api/v1/delete-product/" + id, {
        headers: { userToken: token },
      })
      .then((response) => {
        if (response.data.status) {
          getAllData();
        }
      })
      .catch((err) => console.log(err));
  };

  const deleteCategory = (id) => {
    axios
      .delete("https://api.sellify.vip/api/v1/delete-category/" + id, {
        headers: { userToken: token },
      })
      .then((response) => {
        console.log(response.data);
        if (response.data.status) {
          //nada
        }
      })
      .catch((err) => console.log(err));
  };

  const getAllData = () => {
    axios
      .get("https://api.sellify.vip/api/v1/shop-info/" + shopId, {
        headers: { userToken: token },
      })
      .then((response) => {
        if (response.data.status) {
          let shopName = response.data.shopName;
          let shopToken = response.data.shopToken;

          axios
            .get("https://api.sellify.vip/api/v1/products", {
              headers: { shopName: shopName, apiToken: shopToken },
            })
            .then((response) => {
              if (response.data.status) {
                setProducts(response.data.products);
              }
            });
          axios
            .get("https://api.sellify.vip/api/v1/categories", {
              headers: { shopName: shopName, apiToken: shopToken },
            })
            .then((response) => {
              if (response.data.status) {
                setCategories(response.data.categories);
              }
            });
        }
      });
  };

  useEffect(() => {
    getAllData();
  }, []);

  const columns = [
    {
      name: "Nombre",
      selector: (row) => row.nombre,
    },
    {
      name: "Precio",
      selector: (row) => row.precio,
    },
    {
      name: "Categoría",
      selector: (row) => row.idCategoria,
    },
    {
      name: "Acciones",
      selector: (row) => (
        <>
          <button
            className="btn btn-danger"
            onClick={(event) => {
              event.preventDefault();
              deleteProduct(row.id);
            }}
          >
            --
          </button>
        </>
      ),
    },
  ];

  const categoryColumns = [
    {
      name: "ID",
      selector: (row) => row.id,
    },
    {
      name: "Nombre",
      selector: (row) => row.categoria,
    },
    {
      name: "Ruta",
      selector: (row) => row.categoriaRuta,
    },
    {
      name: "Acciones",
      selector: (row) => (
        <>
          <Link
            to={"/create-product/category/" + row.id}
            className="btn btn-success"
          >
            +
          </Link>{" "}
          &nbsp;
          <button
            className="btn btn-danger"
            onClick={(event) => {
              event.preventDefault();
              deleteCategory(row.id);
              getAllData();
            }}
          >
            --
          </button>
        </>
      ),
    },
  ];

  return (
    <>
      <div className="col-lg-12 col-md-12">
        <div className="card" style={{ minHeight: "485px" }}>
          <div className="card-header card-header-text">
            <h4 className="card-title float-start">Categorías</h4>
            <Link to={"/create-category"} className="float-end btn btn-success">
              Crear categoría
            </Link>
          </div>
          <div className="card-content table-responsive">
            <DataTable columns={categoryColumns} data={categories} />
          </div>
        </div>
      </div>
      <div className="col-lg-12 col-md-12">
        <div className="card" style={{ minHeight: "485px" }}>
          <div className="card-header card-header-text">
            <h4 className="card-title">Productos</h4>
          </div>
          <div className="card-content table-responsive">
            <DataTable columns={columns} data={products} />
          </div>
        </div>
      </div>
    </>
  );
}
