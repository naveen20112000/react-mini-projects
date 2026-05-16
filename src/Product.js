import { useContext, useState } from "react";
import { CartContext } from "./CartContext";

function Products() {
  const { addToCart } = useContext(CartContext);

  const products = [
    { id: 1, name: "Mango", price: 200 },
    { id: 2, name: "Grapes", price: 300 },
    { id: 3, name: "Apple", price: 250 },
  ];

  const [search, setSearch] = useState("");

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Products</h2>

      <input
        type="text"
        placeholder="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.map((p) => (
        <div key={p.id}>
          {p.name} - ₹{p.price}
          <button onClick={() => addToCart(p)}>ADD</button>
        </div>
      ))}
    </div>
  );
}

export default Products;