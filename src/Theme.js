import React from 'react';
import { useState } from 'react';

 function Theme() {
    const [dark,setDark]=useState();

  return (
    <div style={{backgroundColor:dark ?"black":"white",
        color:dark ?"black" : "white",
        height:"100vh",
        paddingTop:"100px",
        transition:"15s",
        width:"auto",
        textAlign:"center"

    }}>
        <h2 style={{color:"green"}}>Dark Mode</h2>
        <button onClick={()=>setDark(!dark)}style={{
          padding: "10px 20px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}>Toggle App</button>


    </div>
  );
}
export default Theme;
