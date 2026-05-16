import { useState } from "react";
function Gall(){
    const images=["https://picsum.photos/200",
    "https://picsum.photos/seed/picsum/200/300",
    "https://picsum.photos/200/300?grayscale"
    ];
    const [i,setI]=useState(0);
    return(
        <div style={{ textAlign:"center",backgroundColor:"skyblue"}}>
            <h2>Gallery App</h2>
            <img src={images[i]} width="300" height="300" alt="img"/>
            <br /> <br />

            <button onClick={()=> setI(i-1)} style={{backgroundColor:"green",color:"white",padding: "10px 20px",border: "none",
      borderRadius: "5px",marginRight: "15px"   
}}>Prev</button>
            <button onClick={()=>setI(i+1)}style={{backgroundColor:"red",padding: "10px 20px",color:"white",border: "none",
      borderRadius: "5px"}}>Next</button>
            </div>
    );
}

export default Gall; 