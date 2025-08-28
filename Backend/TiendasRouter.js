import express from "express";
import { fileURLToPath } from "url";
import { join, dirname } from "path";
import fs from "fs";
import apiRouter from "./Routes.js"; // Importa el enrutador de la API

const tiendasRouter = express.Router();
const currentFileURL = import.meta.url;
const currentFilePath = fileURLToPath(currentFileURL);
const currentDirPath = dirname(currentFilePath);
const errCodes = [400, 401, 403, 404, 500, 503, 502, 501];

tiendasRouter.use((req, res, next) => {
  const subdomain = getSubdomain(req);

  const serveLandingPage = () => {
    const landingPagePath = join(currentDirPath, "../LandingPageProyecto");
    express.static(landingPagePath)(req, res, (err) => {
      if (err) {
        next(err);
      }
    });
  };

  if (errCodes.includes(res.statusCode)) {
    serveLandingPage();
  }

  if (!subdomain) {
    serveLandingPage();
  } else {
    const tiendaFolder = subdomain.toLowerCase();
    const tiendaPath = join(currentDirPath, "../Shops", tiendaFolder);

    if (subdomain === "admin") {
      const adminPanelPath = join(currentDirPath, "../admin-panel", "/");
      express.static(adminPanelPath)(req, res, (err) => {
        if (err && errCodes.includes(err.statusCode)) {
          serveLandingPage();
        } else {
          next(err);
        }
      });
    } else if (subdomain === "api") {
      // Manejar el subdominio "api"
      apiRouter(req, res, next);
    } else {
      fs.promises
        .access(tiendaPath)
        .then(() => {
          express.static(tiendaPath)(req, res, (err) => {
            if (err && errCodes.includes(err.statusCode)) {
              serveLandingPage();
            } else {
              next(err);
            }
          });
        })
        .catch(() => {
          serveLandingPage();
        });
    }
  }
});

tiendasRouter.use((req, res) => {
  const subdomain = getSubdomain(req);
  const tiendaFolder = subdomain ? subdomain.toLowerCase() : null;
  const tiendaPath = join(
    currentDirPath,
    "../Shops",
    tiendaFolder,
    "index.html"
  );

  res.sendFile(tiendaPath, (err) => {
    if (err) {
      const landingPagePath = join(currentDirPath, "../LandingPageProyecto");
      res.status(err.status).sendFile(landingPagePath);
    }
  });
});

function getSubdomain(req) {
  const parts = req.headers.host.split(".");
  return parts.length > 2 ? parts[0] : null;
}

export default tiendasRouter;
