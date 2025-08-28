import React from "react";

import DataTable from "../DataTable/DataTable";

export default function Products() {
  const columns = [
    {
      name: "ID",
      selector: (row) => row.id,
    },
    {
      name: "Nombre",
      selector: (row) => row.name,
    },
    {
      name: "Código Ref.",
      selector: (row) => row.ref_code,
    },
    {
      name: "Ciudad",
      selector: (row) => row.city,
    },
    {
      name: "Estado",
      selector: (row) => row.status,
    },
    {
      name: "Detalles",
      selector: (row) => row.details,
    },
  ];

  const data = [];

  const paramInfo = {
    dataColumns: data,
    columns: columns,
    isSearchable: true,
    searchBy: "ref_code",
  };

  return (
    <div className="col-lg-12 col-md-12">
      <div className="card shadow-lg" style={{ minHeight: "485px" }}>
        <div className="card-header card-header-text">
          <h4 className="card-title">Pedidos</h4>
        </div>
        <div className="card-content table-responsive">
          <DataTable {...paramInfo} />
        </div>
      </div>
    </div>
  );
}
