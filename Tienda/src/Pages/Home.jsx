import Menu from "../Components/Menu";
import { Outlet } from "react-router-dom";
import Footer from "../Components/Footer/Footer";

export default function Home() {
  if (!window.localStorage.getItem("shoppingCart")) {
    const shoppingCart = [];
    window.localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
  }

  if (!window.localStorage.getItem("shippingDetails")) {
    const shippingDetails = {};
    window.localStorage.setItem(
      "shippingDetails",
      JSON.stringify(shippingDetails)
    );
  }

  return (
    <div className="container custom-container-global vh-100">
      <Menu />
      <Outlet />
      <br />
      <Footer />
    </div>
  );
}
