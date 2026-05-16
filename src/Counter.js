import { useState } from "react";
function Counter() {
  const [count,setCount]=useState(0);

  function increase(){
    setCount(count+1);
  }
  function decrease(){
    setCount(count-1);
  }
  function reset(){
    setCount(0);
  }
  return(
    <div style={{textAlign:"center",marginTop:"60px"}}>
        <h1>Counter App</h1>
        <h2>{count}</h2>

        <button onClick={increase} style={{marginRight:"5px",backgroundColor:"green",color:"white"}}>Increase</button>
        <button onClick={decrease} style={{marginLeft:"10px",backgroundColor:"red",color:"white"}}>Decrease</button>
        <button onClick={reset} style={{backgroundColor:"blue",color:"white",marginLeft:"10px"}}>Reset</button>
  
    </div>
  );
  
  

  
    
}

export default Counter;
