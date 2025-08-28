import fs from "fs-extra";
import { exec } from "child_process";

async function compileAndMoveShop(shopName, apiToken, shopPath) {
  try {
    let templatePath = "/var/www/sellify/Tienda";
    const configData = {
      shopName: shopName,
      apiToken: apiToken,
    };

    const configFilePath = `${templatePath}/config.json`;
    await fs.writeJson(configFilePath, configData, { spaces: 2 });
    console.log("Config file created:", configFilePath);

    // Compilar la aplicación
    const compileCommand = "npm run build";
    await runCommand(compileCommand, { cwd: templatePath });
    console.log("Application compiled successfully.");

    // Mover el contenido compilado a /Shops/ShopName/
    const distPath = `${templatePath}/dist`;
    const destinationPath = `/var/www/sellify/Shops/${shopName}`;
    await fs.move(distPath, destinationPath, { overwrite: true });
    console.log("Compiled files moved to:", destinationPath);

    return {
      status: true,
      message: "Proceso completado exitosamente.",
    };
  } catch (error) {
    console.error("Error:", error);
    return {
      status: false,
      message: "Hubo un error durante el proceso.",
    };
  }
}

function runCommand(command, options) {
  return new Promise((resolve, reject) => {
    exec(command, options, (error, stdout, stderr) => {
      if (error) {
        reject(error);
      } else {
        resolve(stdout);
      }
    });
  });
}

export default compileAndMoveShop;
