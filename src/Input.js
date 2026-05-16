import { useState, useEffect } from "react";

function Input() {
  const [count, setCount] = useState(0);
  useEffect(()=>{
    const timer=setInterval(()=>{
        setCount(prev=>prev+1);
    },1000);
    return()=>clearInterval(timer);
  },[])
  return(
    <div style={{textAlign:"center",marginTop:"60px"}}>
        <h1>Auto Counter</h1>
        <h2>{count}</h2>
    </div>
  )

}
export default Input;