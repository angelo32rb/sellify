import React from "react";
import { Link } from "react-router-dom";

import DataTable from "react-data-table-component";

export default function LastOrders() {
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
  ];

  const data = [];

  return (
    <div className="col-lg-7 col-md-12">
      <div className="card shadow-lg" style={{ minHeight: "485px" }}>
        <div className="card-header card-header-text">
          <h4 className="card-title">Últimos pedidos</h4>
          <Link to={"orders"} className="btn border border-info material-icons">
            keyboard_arrow_right
          </Link>
        </div>
        <div className="card-content table-responsive">
          <DataTable columns={columns} data={data} />
        </div>
      </div>
    </div>
  );
}
