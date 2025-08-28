import React from "react";
import { Chart } from "react-google-charts";
import DataTable from "../DataTable/DataTable";

export default function Stats() {
  const chartData = [
    ["Dinero", "Cantidad (€)", { role: "style" }],
    ["Enero", Math.floor(Math.random() * 10000), "#3366cc"],
    ["Febrero", Math.floor(Math.random() * 10000), "#3366cc"],
    ["Marzo", Math.floor(Math.random() * 10000), "#3366cc"],
    ["Abril", Math.floor(Math.random() * 10000), "#3366cc"],
    ["Mayo", Math.floor(Math.random() * 10000), "#3366cc"],
    ["Junio", Math.floor(Math.random() * 10000), "#3366cc"],
    ["Julio", Math.floor(Math.random() * 10000), "#3366cc"],
    ["Agosto", Math.floor(Math.random() * 10000), "#3366cc"],
    ["Septiembre", Math.floor(Math.random() * 10000), "#3366cc"],
  ];
  const columnsPackages = [
    {
      name: "Producto",
      selector: (row) => row.product,
    },
    {
      name: "Categoría",
      selector: (row) => row.category,
    },
    {
      name: "Cantidad",
      selector: (row) => row.cantity,
    },
  ];

  const columnsUserPurchases = [
    {
      name: "Nombre",
      selector: (row) => row.name,
    },
    {
      name: "Cantidad",
      selector: (row) => row.cantity,
    },
    {
      name: "Ciudad",
      selector: (row) => row.city,
    },
  ];

  const dataPackages = [
    { product: "Producto 1", category: "Categoría A", cantity: 10 },
    { product: "Producto 2", category: "Categoría B", cantity: 5 },
    { product: "Producto 3", category: "Categoría A", cantity: 8 },
    { product: "Producto 4", category: "Categoría C", cantity: 12 },
    { product: "Producto 5", category: "Categoría B", cantity: 15 },
    { product: "Producto 6", category: "Categoría A", cantity: 7 },
    { product: "Producto 7", category: "Categoría C", cantity: 20 },
    { product: "Producto 8", category: "Categoría B", cantity: 3 },
    { product: "Producto 9", category: "Categoría A", cantity: 18 },
    { product: "Producto 10", category: "Categoría C", cantity: 6 },
  ];

  const dataUserPurchases = [
    { name: "Usuario 1", cantity: 3, city: "Ciudad A" },
    { name: "Usuario 2", cantity: 7, city: "Ciudad B" },
    { name: "Usuario 3", cantity: 5, city: "Ciudad A" },
    { name: "Usuario 4", cantity: 2, city: "Ciudad C" },
    { name: "Usuario 5", cantity: 10, city: "Ciudad B" },
    { name: "Usuario 6", cantity: 8, city: "Ciudad A" },
    { name: "Usuario 7", cantity: 4, city: "Ciudad C" },
    { name: "Usuario 8", cantity: 6, city: "Ciudad B" },
    { name: "Usuario 9", cantity: 1, city: "Ciudad A" },
    { name: "Usuario 10", cantity: 9, city: "Ciudad C" },
  ];

  const purchasesInfo = {
    dataColumns: [],
    columns: columnsUserPurchases,
    isSearchable: false,
    searchBy: "name",
  };

  const packagesInfo = {
    dataColumns: [],
    columns: columnsPackages,
    isSearchable: false,
    searchBy: "product",
  };

  return (
    <div>
      <div className="col-lg-12 col-md-12">
        <div className="card  shadow-lg" style={{ minHeight: "485px" }}>
          <div className="card-header card-header-text">
            <h4 className="card-title">Compras</h4>
          </div>
          <div className="card-content">
            <Chart
              chartType="ColumnChart"
              width="100%"
              height="400px"
              data={chartData}
            />
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-lg-6 col-md-12">
          <div className="card shadow-lg" style={{ minHeight: "485px" }}>
            <div className="card-header card-header-text">
              <h4 className="card-title">Todas las compras</h4>
            </div>
            <div className="card-content table-responsive">
              <DataTable {...packagesInfo} />
            </div>
          </div>
        </div>
        <div className="col-lg-6 col-md-12">
          <div className="card shadow-lg" style={{ minHeight: "485px" }}>
            <div className="card-header card-header-text">
              <h4 className="card-title">Usuarios con más compras</h4>
            </div>
            <div className="card-content table-responsive">
              <DataTable {...purchasesInfo} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
