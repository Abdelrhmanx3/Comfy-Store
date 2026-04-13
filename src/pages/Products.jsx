/* eslint-disable react-refresh/only-export-components */
import React from "react";
import { Filters, PaginationContainer, ProductsContainer } from "../components";
import { customFetch } from "../utils";
const url = "/products";
const allProducts = (params) => {
  const { search, category, company, sort, price, shipping, page } = params;
  return {
    queryKey: [
      "products",
      search ?? "",
      category ?? "all",
      company ?? "all",
      sort ?? "a-z",
      price ?? 10000,
      shipping ?? false,
      page ?? 1,
    ],
    queryFn: () => customFetch(url, { params }),
  };
};
export const loader =
  (queryClient) =>
  async ({ request }) => {
    const params = Object.fromEntries([
      ...new URL(request.url).searchParams.entries(),
    ]);

    const response = await queryClient.ensureQueryData(allProducts(params));
    const products = response.data.data;
    const meta = response.data.meta;
    return { products, meta, params };
  };
const Products = () => {
  return (
    <div className="align-element">
      <Filters />
      <ProductsContainer />
      <PaginationContainer />
    </div>
  );
};
export default Products;
