import React, { useState } from "react";
import "./App.css";

function App() {
  const productsData = [
    {
      id: 1,
      name: "Running Shoes",
      price: 400,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 1200,
      image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b"
    },
    {
      id: 3,
      name: "Travel Backpack",
      price: 800,
      image: "https://images.unsplash.com/photo-1506765515384-028b60a970df"
    },
    {
      id: 4,
      name: "Cap",
      price: 200,
      image: "https://images.unsplash.com/photo-1521369909029-2afed882baee"
    }
  ];

  const [products, setProducts] = useState(productsData);

  const filterProducts = (type) => {
    if (type === "low") {
      setProducts(productsData.filter(p => p.price < 500));
    } else if (type === "high") {
      setProducts(productsData.filter(p => p.price >= 500));
    } else {
      setProducts(productsData);
    }
  };

  return (
    <div className="container">
      <h1>🛒 Product Store</h1>

      <div className="filters">
        <button onClick={() => filterProducts("all")}>All</button>
        <button onClick={() => filterProducts("low")}>Below ₹500</button>
        <button onClick={() => filterProducts("high")}>Above ₹500</button>
      </div>

      <div className="grid">
        {products.map((p) => (
          <div key={p.id} className="card">
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;