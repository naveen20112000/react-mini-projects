import { useState,useEffect } from "react";
function Mini(){
    const products=[
    { id: 1, name: "mango", price: 200 },
    { id: 2, name: "grapes", price: 300 },
    { id: 3, name: "apple", price: 250 },
        
    ]
const [cart, setCart] = useState(() => {
  const savedCart = localStorage.getItem("cart");
  return savedCart ? JSON.parse(savedCart) : [];
});    const[search,setSearch]=useState("");

    useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart"));
    if (savedCart) {
      setCart(savedCart);
    }
  }, []);

  // Save cart
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);


    const filteredproducts=products.filter((p)=>
        p.name.toLowerCase().includes(search.toLowerCase())
    );

    function addtoCart(product){
        const exist=cart.find((item)=>
            product.id === item.id
         )
         if(exist){
            const updatedCart = cart.map((item)=>
                product.id === item.id
            ?{...item,qty:item.qty+1} : item
            
            );
          setCart(updatedCart);
        
         }
         else{
            setCart([...cart,{...product,qty:1}])
         }
        }
     

     function increaseQty(id){
        setCart(cart.map((item)=>
            item.id === id 
        ?{...item,qty:item.qty+1}:item
    ))
 }
     function decreaseQty(id){
        setCart(cart.map((item)=>
            item.id === id 
        ?{...item,qty:item.qty-1}:item
    )
    .filter((item)=>item.qty>0)
);
}
     function removeItem(id){
        setCart(cart.filter((item)=> item.id !== id
    ));}
    const total =cart.reduce(
        (sum,item) =>sum +item.price*item.qty,
            0
         );
        
        return(
            <div style={{textAlign:"center",marginTop:"60px"}}>
                <h2 style={{backgroundColor:"red",color:"white",textAlign:"center",fontSize:"40px"}}>Mini App</h2>
                <input 
                type="text"
                placeholder="Search"
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
                />
                <br/><br/>
                {filteredproducts.map((p)=>
                <div key={p.id} >
                    {p.name} - {p.price}
                    <button onClick={()=>addtoCart(p)}>ADD</button>

                </div>
            )}
            <div>
                <h2>Cart</h2>
                {cart.length === 0 &&<p>No items in cart</p>}

                {cart.map((item)=>(
                    <div key={item.id}>
                        {item.name}-{item.price} *{item.qty}
                        <button onClick={() => increaseQty(item.id)}>➕</button>
                        <button onClick={() => decreaseQty(item.id)}>➖</button>
                        <button onClick={() => removeItem(item.id)}>❌</button>
                        </div>
                ))}
                <h3>Total: ₹{total}</h3>
            



            </div>
            </div>
         );

}
    


export default Mini ;