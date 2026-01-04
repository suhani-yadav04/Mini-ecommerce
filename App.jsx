import { useEffect, useState } from "react";

const [products, setProducts] = useState([]);
const [filteredProducts, setFilteredProducts] = useState([]);

useEffect(() => {
  fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {
      const withStock = data.map(p => ({
        ...p,
        stock: Math.floor(Math.random() * 6) // 0–5
      }));
      setProducts(withStock);
      setFilteredProducts(withStock);
    });
}, []);



