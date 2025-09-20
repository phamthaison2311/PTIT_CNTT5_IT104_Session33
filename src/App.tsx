import React from "react";
import ListProduct from "./views/ListProduct";
import ProductsCart from "./views/ProductsCart";

export default function App() {
  return (
    <div>
      <h1>Shopping Cart</h1>
      <hr />
      <div style={{display: "flex", gap: "50px"}}>
        <ListProduct />
        <ProductsCart />
      </div>
    </div>
  );
}
