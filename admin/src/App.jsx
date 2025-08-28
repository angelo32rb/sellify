import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";

import HomeComponent from "./Components/Home/Home";
import Products from "./Components/Products/Products";
import Orders from "./Components/Orders/Orders";
import Stats from "./Components/Stats/Stats";
import Support from "./Components/Support/Support";
import Settings from "./Components/Settings/Settings";
import CreateProduct from "./Components/Products/CreateProduct";
import CreateCategory from "./Components/Products/CreateCategory";

function App() {
  const urlParams = new URLSearchParams(window.location.search);
  const token = urlParams.get("token");

  if (token) {
    const decodedInfo = JSON.parse(atob(token));
    let newAccountInfo = {
      id: decodedInfo.id,
      tienda: decodedInfo.tienda,
      token: decodedInfo.token,
    };
    window.localStorage.setItem("accountInfo", JSON.stringify(newAccountInfo));
  }

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}>
            <Route path="/" element={<HomeComponent />} />
            <Route path="/shop" element={<Products />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/stats" element={<Stats />} />
            <Route path="/support" element={<Support />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/create-category" element={<CreateCategory />} />
            <Route
              path="/create-product/category/:categoryId"
              element={<CreateProduct />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
