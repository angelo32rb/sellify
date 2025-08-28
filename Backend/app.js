import express from "express";
import cors from "cors";
import apiRouter from "./Routes.js";
import tiendasRouter from "./TiendasRouter.js";

class App {
  constructor() {
    this.app = express();
    this.PORT = 3900;
    this.ip = "0.0.0.0";

    this.setupMiddlewares();
    this.setupRoutes();
    this.startServer();
  }

  setupMiddlewares() {
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(express.json());
    this.app.use(cors());
  }

  setupRoutes() {
    this.app.use("/api/v1", apiRouter);
    this.app.use(tiendasRouter);
  }

  startServer() {
    this.app.listen(this.PORT, "localhost", () => {
      console.log(
        "Servidor API corriendo en: http://localhost:" + this.PORT + "/api/v1"
      );
    });
  }
}

const myApp = new App();
