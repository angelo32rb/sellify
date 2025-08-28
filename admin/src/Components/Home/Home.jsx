import React from "react";

import CardCharts from "./CardCharts";
import LastOrders from "./LastOrders";
import LastActivities from "./LastActivities";

export default function Home() {
  return (
    <div className="p-2">
      <div className="row">
        <LastOrders />
        <LastActivities />
      </div>
    </div>
  );
}
