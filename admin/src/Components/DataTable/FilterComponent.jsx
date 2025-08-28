import React from "react";

const FilterComponent = ({ filterText, onFilter, onClear }) => (
  <div className="input-group input-group-sm w-25 rounded border border-primary">
    <input
      id="search"
      type="text"
      placeholder="Buscar"
      value={filterText}
      onChange={onFilter}
      className="form-control"
    />
    <button
      className="material-icons btn border border-primary"
      onClick={onClear}
    >
      clear
    </button>
  </div>
);

export default FilterComponent;
