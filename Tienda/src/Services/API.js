import axios from "axios";
import config from "../../config.json";

const API_URL = "https://api.sellify.vip/api/v1";

const getCategories = async () => {
  try {
    const { shopName, apiToken } = config;

    const response = await axios.get(`${API_URL}/categories`, {
      headers: {
        shopName: shopName,
        apiToken: apiToken,
      },
    });

    return response.data;
  } catch (error) {
    console.error("Error al obtener las categorías:", error);
    throw error;
  }
};

const getProductsByCategory = async (categoryName) => {
  try {
    const { shopName, apiToken } = config;

    const response = await axios.get(
      `${API_URL}/get-products-category/${categoryName}`,
      {
        headers: {
          shopName: shopName,
          apiToken: apiToken,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error(
      `Error al obtener los productos de la categoría ${categoryName}:`,
      error
    );
    throw error;
  }
};

export { getCategories, getProductsByCategory };
