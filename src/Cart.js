import { useContext } from "react";
import { CartContext } from "./CartContext";

function Cart(){
    const{cart,increaseQty,decreaseQty,removeItem,total}=
    useContext(CartContext);

    return(
        <div>
            <h2>Cart</h2>
            {cart.length === 0 && <p>No Items in Cart</p>}

            {cart.map((item)=>(
            <div key={item.id}>
                {item.name}-{item.price}*{item.qty}

          <button onClick={() => increaseQty(item.id)}>➕</button>
          <button onClick={() => decreaseQty(item.id)}>➖</button>
          <button onClick={() => removeItem(item.id)}>❌</button> 
          </div>
         ))}
            <h3>Total:₹{total}</h3>
        </div>
    )
}
export default Cart;