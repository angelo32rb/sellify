import DBManager from "../../Services/DBManager.js";

const Shop = {
  getCategories(req, res) {
    let apiToken = req.get("apiToken");
    let shopName = req.get("shopName");

    const db = new DBManager();

    let shopInfo;

    db.getShopInfoFromOwner(apiToken, shopName)
      .then((response) => {
        if (!response.status) {
          throw new Error(response.message);
        }

        shopInfo = response.shopInfo;

        return db.getCategories(shopInfo.id);
      })
      .then((response) => {
        if (!response.status) {
          return res.status(200).send({
            status: false,
            message: response.message,
          });
        }

        return res.status(200).send({
          status: true,
          categories: response.categories,
        });
      })
      .catch((err) => {
        return res.status(500).send({
          status: false,
          message: "Hubo un error interno: \n" + err.message,
        });
      })
      .finally(() => {
        if (db.dbConnection && db.dbConnection.state !== "disconnected") {
          db.closeConnection()
            .then(() => {})
            .catch((err) => console.log(err));
        }
      });
  },

  CreateCategory(req, res) {
    let userToken = req.get("userToken");
    let { category, description, categoryRoute } = req.body;
    const db = new DBManager();

    db.getTokenInfo(userToken)
      .then(async (response) => {
        if (response.status) {
          const shopId = response.accountInfo.tienda;

          try {
            const categoriesResult = await db.getCategories(shopId);

            if (categoriesResult.status) {
              const allCategories = categoriesResult.categories;

              if (allCategories.length < 3) {
                const createCategoryResult = await db.createCategory(
                  category,
                  description,
                  categoryRoute,
                  shopId
                );

                if (createCategoryResult.status) {
                  return res.status(200).send({
                    status: true,
                    message: createCategoryResult.message,
                  });
                } else {
                  return res.status(200).send({
                    status: false,
                    message: createCategoryResult.message,
                  });
                }
              } else {
                return res.status(200).send({
                  status: false,
                  message: "No se puede agregar más de 3 categorías.",
                });
              }
            } else {
              throw new Error(categoriesResult.message);
            }
          } catch (err) {
            return res.status(500).send({
              status: false,
              message: "Hubo un error interno: \n" + err.message,
            });
          }
        } else {
          throw new Error(response.message);
        }
      })
      .finally(() => {
        if (db.dbConnection && db.dbConnection.state !== "disconnected") {
          db.closeConnection()
            .then(() => {})
            .catch((err) => console.log(err));
        }
      });
  },

  DeleteCategory(req, res) {
    let userToken = req.get("userToken");
    let categoryId = req.params.id;
    const db = new DBManager();

    db.getTokenInfo(userToken)
      .then(async (response) => {
        if (response.status) {
          const shopId = response.accountInfo.tienda;

          try {
            const categoryInfo = await db.getCategoryInfo(categoryId, shopId);

            if (categoryInfo.status) {
              const deleteCategoryResult = await db.deleteCategory(categoryId);

              if (deleteCategoryResult.status) {
                return res.status(200).send({
                  status: true,
                  message: deleteCategoryResult.message,
                });
              } else {
                return res.status(200).send({
                  status: false,
                  message: deleteCategoryResult.message,
                });
              }
            } else {
              return res.status(200).send({
                status: false,
                message: categoryInfo.message,
              });
            }
          } catch (err) {
            return res.status(500).send({
              status: false,
              message: "Hubo un error interno: \n" + err.message,
            });
          }
        } else {
          return res.status(200).send({
            status: false,
            message: response.message,
          });
        }
      })
      .finally(() => {
        if (db.dbConnection && db.dbConnection.state !== "disconnected") {
          db.closeConnection()
            .then(() => {})
            .catch((err) => console.log(err));
        }
      });
  },

  getProducts(req, res) {
    let apiToken = req.get("apiToken");
    let shopName = req.get("shopName");

    const db = new DBManager();

    let shopInfo;

    db.getShopInfoFromOwner(apiToken, shopName)
      .then((response) => {
        if (!response.status) {
          throw new Error(response.message);
        }

        shopInfo = response.shopInfo;
        return db.getProducts(shopInfo.id);
      })
      .then((response) => {
        if (!response.status) {
          return res.status(200).send({
            status: false,
            message: response.message,
          });
        }

        return res.status(200).send({
          status: true,
          products: response.products,
        });
      })
      .catch((err) => {
        return res.status(500).send({
          status: false,
          message: "Hubo un error interno: \n" + err.message,
        });
      })
      .finally(() => {
        if (db.dbConnection && db.dbConnection.state !== "disconnected") {
          db.closeConnection()
            .then(() => {})
            .catch((err) => console.log(err));
        }
      });
  },

  createProduct(req, res) {
    let userToken = req.get("userToken");
    let { name, description, price, categoryId } = req.body;
    const db = new DBManager();

    db.getTokenInfo(userToken)
      .then(async (response) => {
        if (response.status) {
          const shopId = response.accountInfo.tienda;

          try {
            const productsResult = await db.getProducts(shopId);

            if (productsResult.status) {
              const allProducts = productsResult.products;

              if (allProducts.length < 50) {
                const createProductResult = await db.createProduct(
                  name,
                  description,
                  price,
                  categoryId
                );

                if (createProductResult.status) {
                  res.status(200).send({
                    status: true,
                    message: createProductResult.message,
                  });
                } else {
                  res.status(200).send({
                    status: false,
                    message: createProductResult.message,
                  });
                }
              } else {
                res.status(200).send({
                  status: false,
                  message: "No se puede agregar más de 10 productos.",
                });
              }
            } else {
              throw new Error(productsResult.message);
            }
          } catch (err) {
            res.status(500).send({
              status: false,
              message: "Hubo un error interno: \n" + err.message,
            });
          }
        } else {
          throw new Error(response.message);
        }
      })
      .finally(() => {
        if (db.dbConnection && db.dbConnection.state !== "disconnected") {
          db.closeConnection()
            .then(() => {})
            .catch((err) => console.log(err));
        }
      });
  },

  deleteProduct(req, res) {
    let userToken = req.get("userToken");
    let productId = req.params.id;
    const db = new DBManager();

    db.getTokenInfo(userToken)
      .then(async (response) => {
        if (response.status) {
          const shopId = response.accountInfo.tienda;

          try {
            const productInfo = await db.getProductInfo(productId);
            console.log(productInfo);
            if (productInfo.status) {
              const deleteProductResult = await db.deleteProduct(productId);

              if (deleteProductResult.status) {
                return res.status(200).send({
                  status: true,
                  message: deleteProductResult.message,
                });
              } else {
                return res.status(200).send({
                  status: false,
                  message: deleteProductResult.message,
                });
              }
            } else {
              return res.status(200).send({
                status: false,
                message: productInfo.message,
              });
            }
          } catch (err) {
            return res.status(500).send({
              status: false,
              message: "Hubo un error interno: \n" + err.message,
            });
          }
        } else {
          return res.status(200).send({
            status: false,
            message: response.message,
          });
        }
      })
      .finally(() => {
        if (db.dbConnection && db.dbConnection.state !== "disconnected") {
          db.closeConnection()
            .then(() => {})
            .catch((err) => console.log(err));
        }
      });
  },
  updateProduct(req, res) {
    let userToken = req.get("userToken");
    let productId = req.params.id;
    let { name, description, price } = req.body;
    const db = new DBManager();

    db.getTokenInfo(userToken)
      .then(async (response) => {
        if (response.status) {
          const shopId = response.accountInfo.tienda;

          try {
            const productInfo = await db.getProductInfo(productId);

            if (productInfo.status) {
              const updateProductResult = await db.updateProduct(
                productId,
                name,
                description,
                price
              );

              if (updateProductResult.status) {
                res.status(200).send({
                  status: true,
                  message: updateProductResult.message,
                });
              } else {
                res.status(200).send({
                  status: false,
                  message: updateProductResult.message,
                });
              }
            } else {
              res.status(200).send({
                status: false,
                message: productInfo.message,
              });
            }
          } catch (err) {
            res.status(500).send({
              status: false,
              message: "Hubo un error interno: \n" + err.message,
            });
          }
        } else {
          throw new Error(response.message);
        }
      })
      .finally(() => {
        if (db.dbConnection && db.dbConnection.state !== "disconnected") {
          db.closeConnection()
            .then(() => {})
            .catch((err) => console.log(err));
        }
      });
  },

  getProductById(req, res) {
    let productId = req.params.id;
    const db = new DBManager();

    db.getProductInfo(productId)
      .then((response) => {
        if (response.status) {
          return res.status(200).send({
            status: true,
            productInfo: response.productInfo,
          });
        } else {
          return res.status(200).send({
            status: false,
            message: response.message,
          });
        }
      })
      .catch((err) => {
        return res.status(500).send({
          status: false,
          message: "Hubo un error interno: \n" + err.message,
        });
      })
      .finally(() => {
        if (db.dbConnection && db.dbConnection.state !== "disconnected") {
          db.closeConnection()
            .then(() => {})
            .catch((err) => console.log(err));
        }
      });
  },

  getCategoryById(req, res) {
    let categoryId = req.params.id;
    const db = new DBManager();

    db.getCategoryPerId(categoryId)
      .then((response) => {
        if (response.status) {
          return res.status(200).send({
            status: true,
            categoryInfo: response.categoryInfo,
          });
        } else {
          return res.status(200).send({
            status: false,
            message: response.message,
          });
        }
      })
      .catch((err) => {
        return res.status(500).send({
          status: false,
          message: "Hubo un error interno: \n" + err.message,
        });
      })
      .finally(() => {
        if (db.dbConnection && db.dbConnection.state !== "disconnected") {
          db.closeConnection()
            .then(() => {})
            .catch((err) => console.log(err));
        }
      });
  },

  getProductsCategory(req, res) {
    let apiToken = req.get("apiToken");
    let shopName = req.get("shopName");
    let categoryRoute = req.params.categoryRoute;

    const db = new DBManager();

    let shopInfo;

    db.getShopInfoFromOwner(apiToken, shopName)
      .then(async (response) => {
        if (!response.status) {
          throw new Error(response.message);
        }

        shopInfo = response.shopInfo;
        return db.getProductsCategory(shopInfo.id, categoryRoute);
      })
      .then((response) => {
        if (!response.status) {
          return res.status(200).send({
            status: false,
            message: response.message,
          });
        }

        return res.status(200).send({
          status: true,
          products: response.products,
        });
      })
      .catch((err) => {
        return res.status(500).send({
          status: false,
          message: "Hubo un error interno: \n" + err.message,
        });
      })
      .finally(() => {
        if (db.dbConnection && db.dbConnection.state !== "disconnected") {
          db.closeConnection()
            .then(() => {})
            .catch((err) => console.log(err));
        }
      });
  },

  updateCategory(req, res) {
    let userToken = req.get("userToken");
    let categoryId = req.params.id;
    let { category, description, categoryRoute } = req.body;
    const db = new DBManager();

    db.getTokenInfo(userToken)
      .then(async (response) => {
        if (response.status) {
          const shopId = response.accountInfo.tienda;

          try {
            const categoryInfo = await db.getCategoryInfo(categoryId, shopId);

            if (categoryInfo.status) {
              const updateCategoryResult = await db.updateCategory(
                categoryId,
                category,
                description,
                categoryRoute
              );

              if (updateCategoryResult.status) {
                res.status(200).send({
                  status: true,
                  message: updateCategoryResult.message,
                });
              } else {
                res.status(200).send({
                  status: false,
                  message: updateCategoryResult.message,
                });
              }
            } else {
              res.status(200).send({
                status: false,
                message: categoryInfo.message,
              });
            }
          } catch (err) {
            res.status(500).send({
              status: false,
              message: "Hubo un error interno: \n" + err.message,
            });
          }
        } else {
          throw new Error(response.message);
        }
      })
      .finally(() => {
        if (db.dbConnection && db.dbConnection.state !== "disconnected") {
          db.closeConnection()
            .then(() => {})
            .catch((err) => console.log(err));
        }
      });
  },
};

export default Shop;
