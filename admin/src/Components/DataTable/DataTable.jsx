import React, { useMemo, useState } from "react";
import DataTable from "react-data-table-component";
import PropTypes from "prop-types";

import FilterComponent from "./FilterComponent";

export default function CustomDataTable(props) {
  const [filterText, setFilterText] = useState("");
  const [resetPaginationToggle, setResetPaginationToggle] = useState(false);

  const { dataColumns, columns, isSearchable, searchBy } = props;

  if (!isSearchable) {
    return <DataTable columns={columns} data={dataColumns} />;
  }

  const filteredItems = dataColumns
    ? dataColumns.filter(
        (item) =>
          item.name.toLowerCase().indexOf(filterText.toLowerCase()) !== -1
      )
    : [];

  const subHeaderComponent = useMemo(() => {
    const handleClear = () => {
      if (filterText) {
        setResetPaginationToggle(!resetPaginationToggle);
        setFilterText("");
      }
    };

    return (
      <FilterComponent
        onFilter={(e) => setFilterText(e.target.value)}
        onClear={handleClear}
        filterText={filterText}
      />
    );
  }, [filterText, resetPaginationToggle]);

  return (
    <DataTable
      title=""
      columns={columns}
      data={filteredItems}
      defaultSortField={searchBy}
      pagination
      subHeader
      subHeaderComponent={subHeaderComponent}
    />
  );
}

CustomDataTable.propTypes = {
  dataColumns: PropTypes.array.isRequired,
  columns: PropTypes.array.isRequired,
  isSearchable: PropTypes.bool.isRequired,
  searchBy: PropTypes.string.isRequired,
};
