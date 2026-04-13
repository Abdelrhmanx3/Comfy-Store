/* eslint-disable react-refresh/only-export-components */
import React from "react";
import { Hero, ProductsGrid } from "../components";
import { customFetch } from "../utils";
const url = '/products?featured=true'
const featuredQuery ={
  queryKey: ['feturedProducts'],
  queryFn: ()=> customFetch(url),
}
export const loader = (queryClien) => async ()=>{
  const response = await queryClien.ensureQueryData(featuredQuery)
  const products  = response.data.data
  return {products}
}
const Landing = () => {
  return <>
    <Hero/>
    <ProductsGrid/>
  </>;
};

export default Landing;
