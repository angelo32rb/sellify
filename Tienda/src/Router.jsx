import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import Categories from "./Components/Categories/Categories";
import TopCategories from "./Components/TopCategories/TopCategories";
import Products from "./Components/Products/Products";
import ShoppingCart from "./Components/ShoppingCart/ShoppingCart";
import Detalles from "./Components/Detalles/Detalles";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}>
          <Route index element={<TopCategories />} />
          <Route path="inicio" element={<TopCategories />} />
          <Route path="categorias" element={<Categories />} />
          <Route path="categorias/:categoryName" element={<Products />} />
          <Route path="carrito" element={<ShoppingCart />} />
          <Route path="detalles" element={<Detalles />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
