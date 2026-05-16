import { useState, useEffect } from "react";

function Fullapp() {

  const [product, setProduct] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch Products
  useEffect(() => {

    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProduct(data));

  }, []);

  // Search Filter
  const filteredproduct = product.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  // Add To Cart
  function addToCart(product) {

    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {

      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

      setCart(updatedCart);

    } else {

      setCart([
        ...cart,
        { ...product, quantity: 1 }
      ]);

    }
  }

  // Increase Quantity
  function increaseQuantity(id) {

    const updatedCart = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    setCart(updatedCart);
  }

  // Decrease Quantity
  function decreaseQuantity(id) {

    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);
  }
const totalPrice = cart.reduce(
    (total,item)=> total + item.price*item.quantity,
    0
)


  // Loading
  if (product.length === 0) {
    return <h1>Loading...</h1>;
  }

  return (

    <div style={{ padding: "20px" }}>

      <h1>Shopping App</h1>

      <input
        type="text"
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Products */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px"
        }}
      >

        {filteredproduct.map((p) => (

          <div
            key={p.id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              textAlign: "center"
            }}
          >

            <img
              src={p.image}
              width="100"
              height="100"
              alt="img"
            />

            <h3>
              {p.title.substring(0, 30)}...
            </h3>

            <p>${p.price}</p>

            <button onClick={() => addToCart(p)}>
              Add To Cart
            </button>

          </div>

        ))}

      </div>

      {/* Cart Section */}

      <h2 style={{ marginTop: "40px" }}>
        Cart Items
      </h2>

      {cart.map((item) => (

        <div
          key={item.id}
          style={{
            border: "1px solid black",
            marginBottom: "10px",
            padding: "10px"
          }}
        >
            <h2> Total Price:${totalPrice.toFixed(2)}</h2>

          <h4>
            {item.title.substring(0, 20)}
          </h4>

          <button
            onClick={() => decreaseQuantity(item.id)}
          >
            -
          </button>

          <span style={{ margin: "10px" }}>
            {item.quantity}
          </span>

          <button
            onClick={() => increaseQuantity(item.id)}
          >
            +
          </button>

        </div>

      ))}

    </div>

  );
}

export default Fullapp;

