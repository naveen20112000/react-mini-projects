import {useState,useEffect} from "react";
function Autogal(){
    const images=[
        "https://picsum.photos/200",
    "https://picsum.photos/seed/picsum/200/300",
    "https://picsum.photos/200/300?grayscale"

    ];
    const[i,setI]=useState(0);

    useEffect(()=>{
        const timer=setInterval(()=>{
            setI(prev=>(prev+1)%images.length);
        },2000);
        return()=>clearInterval(timer);

    },[]);
    return(
        <div style={{textAlign:"center",backgroundcolor:"skyblue",padding:"30px"}}>
            <h2>Auto Gallery</h2>
            <img src={images[i]} width="300"height="300" alt="img"/>
            <br/> <br/>

            <div style={{display:"flex",justifyContent:"center",gap:"15px"}}>
            <button onClick={()=>i>0&& setI(i-1)}>Prev</button>
            <button onClick={()=>i<images.length-1 && setI(i+1)}>Next</button>

             </div>

        </div>
    );
    

};
export default Autogal;



