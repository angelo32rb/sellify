import React, { useEffect } from "react";
import axios from "axios";
import { Outlet } from "react-router-dom";
import "../assets/css/custom.css";
import "../assets/css/style.css";

import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
import Footer from "../Components/Footer";
import CardCharts from "../Components/Home/CardCharts";

function Home() {
  if (!window.localStorage.getItem("accountInfo")) {
    window.location.href = "https://sellify.vip";
  }

  let accInfo = JSON.parse(window.localStorage.getItem("accountInfo"));
  let token = accInfo.token;

  useEffect(() => {
    axios
      .post("https://api.sellify.vip/api/v1/token-validation", { token: token })
      .then((response) => {
        if (!response.data.status) {
          window.localStorage.removeItem("accountInfo");
          window.location.href = "https://sellify.vip";
        }
      });
  }, [token]);
  return (
    <div className="wrapper">
      <Sidebar />
      <div id="content">
        <div className="main-content">
          <Navbar />
          <CardCharts />
          <Outlet />
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default Home;
