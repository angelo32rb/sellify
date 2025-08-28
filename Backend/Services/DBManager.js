import mysql from "mysql";
import md5 from "md5";
import compileAndMoveShop from "../Services/CompileShop.js";

class DBManager {
  constructor() {
    this.dbConnection = mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "LIzReznFtrly",
      database: "sellify",
    });

    this.dbConnection.connect((err) => {
      if (err) {
        console.error("Error al conectar a la base de datos: " + err.message);
      }
    });
  }

  getShopInfo(id) {
    return new Promise((resolve, reject) => {
      let sql = "SELECT * FROM tienda WHERE id = ?";
      this.dbConnection.query(sql, [id], (err, result) => {
        if (err) {
          reject({
            status: false,
            message: err,
          });
        }

        resolve({
          status: true,
          shopToken: result,
        });
      });
    });
  }

  insertUserData(user, email, password, shop) {
    return new Promise((resolve, reject) => {
      try {
        password = md5(password);
        let sql = "SELECT * FROM usuarios WHERE user = ?";
        this.dbConnection.query(sql, [user], (err, result) => {
          if (err) {
            reject({
              status: false,
              message: err,
            });
          } else {
            if (result.length > 0) {
              resolve({
                status: false,
                message: "Ya existe un usuario con ese nombre.",
              });
            } else {
              let sql = "SELECT * FROM tienda WHERE nombre = ?";
              this.dbConnection.query(sql, [shop], (err, result) => {
                if (err) {
                  reject({
                    status: false,
                    message: "Hubo un error interno: \n" + err,
                  });
                }

                if (result.length == 0) {
                  let sql =
                    "INSERT INTO tienda (nombre, descripcion, rutaCarpeta, apiToken) VALUES (?, ?, ?, ?)";
                  let shopPath = `/var/www/sellify/Shops/${shop}`;
                  let apiToken = md5(shopPath + shop);
                  this.dbConnection.query(
                    sql,
                    [shop, "", shopPath, apiToken],
                    async (err, result) => {
                      if (err) {
                        reject({
                          status: false,
                          message: "Hubo un error interno: \n" + err,
                        });
                      }

                      if (result) {
                        const compileResult = await compileAndMoveShop(
                          shop,
                          apiToken,
                          shopPath
                        );

                        if (compileResult.status) {
                          let tokenUser = md5(user + password);
                          let sql =
                            "INSERT INTO usuarios (user, password, email, token, tienda) VALUES (?, ?, ?, ?, ?)";
                          this.dbConnection.query(
                            sql,
                            [user, password, email, tokenUser, result.insertId],
                            (err, result) => {
                              if (err) {
                                reject({
                                  status: false,
                                  message: "Hubo un error interno: \n" + err,
                                });
                              }
                              resolve({
                                status: true,
                                message:
                                  "Se ha creado el usuario y su tienda correspondida.",
                              });
                            }
                          );
                        } else {
                          reject({
                            status: false,
                            message: compileResult.message,
                          });
                        }
                      }
                    }
                  );
                } else {
                  resolve({
                    status: false,
                    message: "La tienda existe.",
                  });
                }
              });
            }
          }
        });
      } catch (error) {
        reject({
          status: false,
          message: "Hubo un error interno: \n" + error,
        });
      }
    });
  }

  login(user, password) {
    return new Promise((resolve, reject) => {
      password = md5(password);
      let sql = "SELECT * FROM usuarios WHERE user = ? AND password = ?";
      this.dbConnection.query(sql, [user, password], (err, result) => {
        if (err) {
          reject({
            status: false,
            message: "Hubo un error interno: \n" + err,
          });
        }

        if (result.length > 0) {
          resolve({
            status: true,
            accountInfo: result[0],
          });
        } else {
          resolve({
            status: false,
            message: "El usuario o la contraseña están incorrectos.",
          });
        }
      });
    });
  }

  getTokenInfo(token) {
    return new Promise((resolve, reject) => {
      let sql = "SELECT * FROM usuarios  WHERE token = ?";
      this.dbConnection.query(sql, [token], (err, result) => {
        if (err) {
          reject({
            status: false,
            message: "Hubo un error interno: \n" + err,
          });
        }

        if (result.length > 0) {
          resolve({
            status: true,
            accountInfo: result[0],
          });
        } else {
          resolve({
            status: false,
            message: "No existe ninguna cuenta con ese token.",
          });
        }
      });
    });
  }

  getShopInfoFromOwner(apiToken, shopName) {
    return new Promise((resolve, reject) => {
      let sql = "SELECT * FROM tienda WHERE nombre = ? AND apiToken = ?";
      this.dbConnection.query(sql, [shopName, apiToken], (err, result) => {
        if (err) {
          reject({
            status: false,
            message: "Hubo un error interno: \n" + err,
          });
        }

        if (result.length != 0) {
          resolve({
            status: true,
            shopInfo: result[0],
          });
        } else {
          resolve({
            status: false,
            message: "No existe ninguna tienda con ese nombre y API Token.",
          });
        }
      });
    });
  }

  getCategories(shopId) {
    return new Promise((resolve, reject) => {
      let sql = "SELECT * FROM categorias WHERE idTienda = ?";
      this.dbConnection.query(sql, [shopId], (err, results) => {
        if (err) {
          reject({
            status: false,
            message: "Hubo un error interno: \n" + err,
          });
        }

        const categories = results.map((result) => ({
          id: result.id,
          categoria: result.categoria,
          descripcion: result.descripcion,
          categoriaRuta: result.categoriaRuta,
          idTienda: result.idTienda,
        }));

        resolve({
          status: true,
          categories: categories,
        });
      });
    });
  }

  createCategory(category, description, categoryRoute, idShop) {
    return new Promise((resolve, reject) => {
      let checkCategorySql =
        "SELECT * FROM categorias WHERE categoria = ? AND idTienda = ?";
      this.dbConnection.query(
        checkCategorySql,
        [category, idShop],
        (checkCategoryErr, checkCategoryResult) => {
          if (checkCategoryErr) {
            reject({
              status: false,
              message: "Hubo un error interno: \n" + checkCategoryErr,
            });
          }

          if (checkCategoryResult.length > 0) {
            resolve({
              status: false,
              message: "La categoría ya existe para esa tienda.",
            });
          } else {
            let checkRouteSql =
              "SELECT * FROM categorias WHERE categoriaRuta = ? AND idTienda = ?";
            this.dbConnection.query(
              checkRouteSql,
              [categoryRoute, idShop],
              (checkRouteErr, checkRouteResult) => {
                if (checkRouteErr) {
                  reject({
                    status: false,
                    message: "Hubo un error interno: \n" + checkRouteErr,
                  });
                }

                if (checkRouteResult.length > 0) {
                  resolve({
                    status: false,
                    message: "La categoriaRuta ya existe para esa tienda.",
                  });
                } else {
                  let sql =
                    "INSERT INTO categorias (categoria, descripcion, categoriaRuta, idTienda) VALUES (?, ?, ?, ?)";
                  this.dbConnection.query(
                    sql,
                    [category, description, categoryRoute, idShop],
                    (err, result) => {
                      if (err) {
                        reject({
                          status: false,
                          message: "Hubo un error interno: \n" + err,
                        });
                      }

                      resolve({
                        status: true,
                        message: "Se ha creado la nueva categoría",
                      });
                    }
                  );
                }
              }
            );
          }
        }
      );
    });
  }

  deleteCategory(categoryId) {
    return new Promise((resolve, reject) => {
      let sql = "DELETE FROM categorias WHERE id = ?";
      this.dbConnection.query(sql, [categoryId], (err, result) => {
        if (err) {
          reject({
            status: false,
            message: "Hubo un error interno: \n" + err,
          });
        }

        if (result.affectedRows > 0) {
          let sql = "DELETE FROM productos WHERE idCategoria = ?";
          this.dbConnection.query(sql, [categoryId], (err, result) => {
            if (err) {
              reject({
                status: false,
                message: "Hubo un error interno: \n" + err,
              });
            }
            if (result.affectedRows > 0) {
              let sql = "DELETE FROM productos WHERE idCategoria = ?";
              this.dbConnection.query(sql, [categoryId], (err, result) => {
                if (result.affectedRows > 0) {
                  if (err) {
                    reject({
                      status: false,
                      message: "Hubo un error interno: \n" + err,
                    });
                  }
                  resolve({
                    status: true,
                    message:
                      "Se ha borrado la categoría y sus productos con éxito.",
                  });
                }
              });
            }
          });
        } else {
          resolve({
            status: false,
            message: "La categoría no existe.",
          });
        }
      });
    });
  }

  updateProduct(productId, name, description, price) {
    return new Promise((resolve, reject) => {
      let sql =
        "UPDATE productos SET nombre = ?, descripcion = ?, precio = ? WHERE id = ?";
      this.dbConnection.query(
        sql,
        [name, description, price, productId],
        (err, result) => {
          if (err) {
            reject({
              status: false,
              message: "Hubo un error interno: \n" + err,
            });
          } else {
            resolve({
              status: true,
              message: "Se ha actualizado el producto con éxito.",
            });
          }
        }
      );
    });
  }

  getCategoryInfo(categoryId, shopId) {
    return new Promise((resolve, reject) => {
      let sql = "SELECT * FROM categorias WHERE id = ? AND idTienda = ?";
      this.dbConnection.query(sql, [categoryId, shopId], (err, result) => {
        if (err) {
          reject({
            status: false,
            message: "Hubo un error interno: \n" + err,
          });
        }

        if (result.length > 0) {
          const categoryInfo = {
            id: result[0].id,
            categoria: result[0].categoria,
            descripcion: result[0].descripcion,
            categoriaRuta: result[0].categoriaRuta,
            idTienda: result[0].idTienda,
          };

          resolve({
            status: true,
            categoryInfo: categoryInfo,
          });
        } else {
          resolve({
            status: false,
            message: "La categoría no existe para esa tienda.",
          });
        }
      });
    });
  }

  getCategoryPerId(categoryId) {
    return new Promise((resolve, reject) => {
      let sql = "SELECT * FROM categorias WHERE id = ?";
      this.dbConnection.query(sql, [categoryId], (err, result) => {
        if (err) {
          reject({
            status: false,
            message: "Hubo un error interno: \n" + err,
          });
        }

        if (result.length > 0) {
          const categoryInfo = {
            id: result[0].id,
            categoria: result[0].categoria,
            descripcion: result[0].descripcion,
            categoriaRuta: result[0].categoriaRuta,
            idTienda: result[0].idTienda,
          };

          resolve({
            status: true,
            categoryInfo: categoryInfo,
          });
        } else {
          resolve({
            status: false,
            message: "La categoría no existe.",
          });
        }
      });
    });
  }

  updateCategory(categoryId, category, description, categoryRoute) {
    return new Promise((resolve, reject) => {
      let sql =
        "UPDATE categorias SET categoria = ?, descripcion = ?, categoriaRuta = ? WHERE id = ?";
      this.dbConnection.query(
        sql,
        [category, description, categoryRoute, categoryId],
        (err, result) => {
          if (err) {
            reject({
              status: false,
              message: "Hubo un error interno: \n" + err,
            });
          } else {
            resolve({
              status: true,
              message: "Se ha actualizado la categoría con éxito.",
            });
          }
        }
      );
    });
  }

  getProducts(shopId) {
    return new Promise((resolve, reject) => {
      let sql =
        "SELECT * FROM productos WHERE idCategoria IN (SELECT id FROM categorias WHERE idTienda = ?)";
      this.dbConnection.query(sql, [shopId], (err, results) => {
        if (err) {
          reject({
            status: false,
            message: "Hubo un error interno: \n" + err,
          });
        }
        const products = results.map((result) => ({
          id: result.id,
          nombre: result.nombre,
          descripcion: result.descripcion,
          precio: result.precio,
          idCategoria: result.idCategoria,
        }));

        resolve({
          status: true,
          products: products,
        });
      });
    });
  }

  getProductsCategory(shopId, categoryRoute) {
    return new Promise((resolve, reject) => {
      let sql =
        "SELECT * FROM productos WHERE idCategoria = (SELECT id FROM categorias WHERE categoriaRuta = ? AND idTienda = ?)";
      this.dbConnection.query(sql, [categoryRoute, shopId], (err, results) => {
        if (err) {
          reject({
            status: false,
            message: "Hubo un error interno: \n" + err,
          });
        }

        const products = results.map((result) => ({
          id: result.id,
          nombre: result.nombre,
          descripcion: result.descripcion,
          precio: result.precio,
          idCategoria: result.idCategoria,
        }));

        resolve({
          status: true,
          products: products,
        });
      });
    });
  }

  createProduct(name, description, price, categoryId) {
    return new Promise((resolve, reject) => {
      let sql =
        "INSERT INTO productos (nombre, descripcion, precio, idCategoria) VALUES (?, ?, ?, ?)";
      this.dbConnection.query(
        sql,
        [name, description, price, categoryId],
        (err, result) => {
          if (err) {
            reject({
              status: false,
              message: "Hubo un error interno: \n" + err,
            });
          } else {
            resolve({
              status: true,
              message: "Se ha creado el nuevo producto",
            });
          }
        }
      );
    });
  }

  getProductInfo(productId) {
    return new Promise((resolve, reject) => {
      let sql = "SELECT * FROM productos WHERE id = ?";
      this.dbConnection.query(sql, [productId], (err, result) => {
        if (err) {
          reject({
            status: false,
            message: "Hubo un error interno: \n" + err,
          });
        }

        if (result.length > 0) {
          resolve({
            status: true,
            productInfo: result[0],
          });
        } else {
          resolve({
            status: false,
            message: "El producto no existe para esa tienda.",
          });
        }
      });
    });
  }

  deleteProduct(productId) {
    return new Promise((resolve, reject) => {
      let sql = "DELETE FROM productos WHERE id = ?";
      this.dbConnection.query(sql, [productId], (err, result) => {
        if (err) {
          reject({
            status: false,
            message: "Hubo un error interno: \n" + err,
          });
        }

        if (result.affectedRows > 0) {
          resolve({
            status: true,
            message: "Se ha borrado el producto con éxito.",
          });
        } else {
          resolve({
            status: false,
            message: "El producto no existe.",
          });
        }
      });
    });
  }

  closeConnection() {
    return new Promise((resolve, reject) => {
      this.dbConnection.end((err) => {
        if (err) {
          reject({
            status: false,
            message: err.message,
          });
        } else {
          resolve({
            status: true,
            message: "Se ha cerrado la conexión a la base de datos",
          });
        }
      });
    });
  }
}

export default DBManager;
