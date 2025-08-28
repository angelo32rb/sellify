import express from "express";
import ServerStatus from "./Controller/INIT/ServerStatus.js";
import Auth from "./Controller/Auth/Auth.js";
import Shop from "./Controller/shop/Shop.js";

class Router {
  router;

  constructor() {
    this.router = express.Router();

    this.getRequests();
    this.postRequest();
    this.putRequests();
    this.deleteRequests();
  }

  getRequests() {
    this.router.get("/api-status", ServerStatus.ServerStatus);
    this.router.get("/categories", Shop.getCategories);
    this.router.get("/products", Shop.getProducts);
    this.router.get("/get-product/:id", Shop.getProductById);
    this.router.get("/get-category/:id", Shop.getCategoryById);
    this.router.get(
      "/get-products-category/:categoryRoute",
      Shop.getProductsCategory
    );
    this.router.get("/shop-info/:id", Auth.shopInfo);
    this.router.get("/get-shop-link/:id", Auth.getShopLink);
  }

  postRequest() {
    this.router.post("/login", Auth.Login);
    this.router.post("/sign-up", Auth.Register);
    this.router.post("/token-validation", Auth.TokenValidation);
    this.router.post("/create-category", Shop.CreateCategory);
    this.router.post("/create-product", Shop.createProduct);
  }

  putRequests() {
    this.router.put("/update-category/:id", Shop.updateCategory);
    this.router.put("/update-product/:id", Shop.updateProduct);
  }

  deleteRequests() {
    this.router.delete("/delete-category/:id", Shop.DeleteCategory);
    this.router.delete("/delete-product/:id", Shop.deleteProduct);
  }
}

export default new Router().router;
