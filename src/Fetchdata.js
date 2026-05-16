import { useState,useEffect } from "react";
function Fetchdata() {
    const[product,setProduct]=useState([]);
    useEffect(()=>{
        fetch("https://fakestoreapi.com/products")
        .then(res=>res.json())
        .then(data=>{setProduct(data);})

    },[])
    
    return(
        <div style={{textAlign:"center" }}>
            <h1>Product List</h1>
            {product.map(p=>(
                <div key={p.id} style={{
                    border: "1px solid gray",
                    margin: "20px",
                    padding: "10px",
                    borderRadius: "10px"
                }}>
                    <img src={p.image} width="150" height="150" alt="img"/>
                    <h2>{p.titlr}</h2>
                    <h2>{p.price}</h2>
                    </div>
            ))}
        </div>

    )
}
export default Fetchdata;