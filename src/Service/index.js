import axios from "axios";
import { data } from "react-router";

const token = localStorage.getItem("token");

export const getCategories = async () => {
  const result = await axios.get("https://ecommerce.ibradev.me/categories/all");
  return result?.data;
};

export const getCategoryProducts = async (id) => {
  const result = await axios.get(
    `https://ecommerce.ibradev.me/products/all?categoryId=${id}`
  );
  return result?.data;
};

export const getProducts = async () => {
  const result = await axios.get("https://ecommerce.ibradev.me/products/all");
  return result?.data;
};

export const getProductsDetail = async (id) => {
  const result = await axios.get(
    `https://ecommerce.ibradev.me/products/get/${id}`
  );
  return result?.data;
};

export const getSubProducts = async (id, page = null, query) => {
  console.log(query);
  
  const url = page
    ? `https://ecommerce.ibradev.me/products/all?subcategoryId=${id}&page=${page}?${query}`
    : `https://ecommerce.ibradev.me/products/all?subcategoryId=${id}?${query}`
  const result = await axios.get(url);
  return result?.data;
};

export const PostLogin = async (params) => {
  const result = await axios.post("https://ecommerce.ibradev.me/login", params);
  return result;
};

export const PostRegister = async (params) => {
  const result = (
    await axios.post("https://ecommerce.ibradev.me/register", params)
  ).data;
  return result;
};

export const searchProduct = async (value) => {
  const result = await axios.get(
    `https://ecommerce.ibradev.me/products/search?q=${value}`
  );
  return result?.data;
};

export const postSebet = async (params) => {
  const result = await axios.post(
    "https://ecommerce.ibradev.me/cart/add",
    params,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  ).data;
  return result?.data;
};

export const getSebet = async () => {
  const result = await axios.get("https://ecommerce.ibradev.me/cart/all?", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return result?.data;
};

export const addCount = async (params) => {
  const result = await axios.post(
    `https://ecommerce.ibradev.me/cart/add`,
    params,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return result?.data;
};

export const minusCount = async (params) => {
  const result = await axios.post(
    `https://ecommerce.ibradev.me/cart/add`,
    params,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return result?.data;
};

export const deleteBasket = async (id) => {
  const result = await axios.delete(`https://ecommerce.ibradev.me/cart/delete/${id}`, {
    headers: {
        Authorization : `Bearer ${token}`,
    }
  });
  return result?.data;
};

export const getBrands = async() => {
  const result = await axios.get('https://ecommerce.ibradev.me/brands/all', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
  return result.data
}