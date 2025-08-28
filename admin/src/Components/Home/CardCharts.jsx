import React from "react";

export default function CardCharts() {
  return (
    <div className="row">
      <div className="col-lg-3 col-md-6 col-sm-6">
        <div className="card rounded-start  card-stats shadow">
          <div className="card-header">
            <div className="icon icon-warning">
              <span className="material-icons">equalizer</span>
            </div>
          </div>
          <div className="card-content">
            <p className="category">
              <strong>Visitas</strong>
            </p>
            <h3 className="card-title">0</h3>
          </div>
          <div className="card-footer">
            <div className="stats">
              <i className="material-icons text-info">info</i>
              <a href="#"> Visitas totales</a>
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-3 col-md-6 col-sm-6">
        <div className="card rounded-start  card-stats shadow">
          <div className="card-header">
            <div className="icon icon-rose">
              <span className="material-icons">shopping_cart</span>
            </div>
          </div>
          <div className="card-content">
            <p className="category">
              <strong>Pedidos</strong>
            </p>
            <h3 className="card-title">0</h3>
          </div>
          <div className="card-footer">
            <div className="stats">
              <i className="material-icons">local_offer</i> Pedidos totales
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-3 col-md-6 col-sm-6">
        <div className="card rounded-start  card-stats shadow">
          <div className="card-header">
            <div className="icon icon-success">
              <span className="material-icons">attach_money</span>
            </div>
          </div>
          <div className="card-content">
            <p className="category">
              <strong>Ventas</strong>
            </p>
            <h3 className="card-title">0</h3>
          </div>
          <div className="card-footer">
            <div className="stats">
              <i className="material-icons">date_range</i> Ventas totales
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-3 col-md-6 col-sm-6">
        <div className="card rounded-start  card-stats shadow">
          <div className="card-header">
            <div className="icon icon-info">
              <span className="material-icons">follow_the_signs</span>
            </div>
          </div>
          <div className="card-content">
            <p className="category">
              <strong>Mensajes</strong>
            </p>
            <h3 className="card-title">0 mensajes</h3>
          </div>
          <div className="card-footer">
            <div className="stats">
              <i className="material-icons">people</i> Mensajes de soporte
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
