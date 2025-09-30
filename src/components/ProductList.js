import React, { useState, useEffect } from "react";
import { saveGame } from "../utils/idb";
import Notifications from "./Notifications";
import Camera from "./Camera";
import Geolocation from "./Geolocation";

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Datos simulando API
    const data = [
      { id: 1, title: "Zelda: Breath of the Wild", price: 59 },
      { id: 2, title: "Mario Kart 8 Deluxe", price: 49 },
      { id: 3, title: "Metroid Dread", price: 39 },
    ];
    setProducts(data);
  }, []);

  const handleSave = (product) => {
    saveGame(product);
    alert(`Guardaste "${product.title}" offline ✅`);
  };

  return (
    <main>
      <h2>Catálogo de Juegos</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            <span>{p.title} - ${p.price}</span>
            <div>
              <button onClick={() => handleSave(p)}>💾 Offline</button>
            </div>
          </li>
        ))}
      </ul>

      {/* Funciones PWA */}
      <Notifications />
      <Camera />
      <Geolocation />
    </main>
  );
}

export default ProductList;
