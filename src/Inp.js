import { useState } from "react";
function Inp() {
  const[name,setName]=useState("");
  function handleChange(event){
    setName(event.target.value);
  }
  return( 
    <div style={{textAlign:"center",backgroundColor:"skyblue",color:"white",marginTop:"60px"}}>
      <h1>Input Handling</h1>
      <input
      type="text"
      placeholder="Enter your Name"
      onChange={handleChange}
      />
      <h2>Hello {name}</h2>

    </div>
  )
}
export default Inp;