import React from 'react';
import { useState } from 'react';

function Calculator() {
    const[num1,setNum1]=useState("");
    const[num2,setNum2]=useState("");
    const[result,setResult]=useState("");
    
    function add(){
        setResult(Number(num1)+Number(num2));
    }

    function subtract(){
        setResult(Number(num1)- Number(num2));
    }

    function multiply(){
        setResult(Number(num1)* Number(num2));
    }
    function divide(){
        setResult(Number(num1)/Number(num2));
    }
    function modules(){
        setResult(Number(num1)%Number(num2));
    }
    return (
    <div style={{textAlign:"center"}}>
    <h2> Calculator App</h2>

    <input
    type="number"
    onChange={(e)=>setNum1(e.target.value)} style={{backgroundColor:"powderblue",color:"white"}}
    
    />
    <input
    type="number"
    onChange={(e)=>setNum2(e.target.value)} style={{backgroundColor:"powderblue",color:"white"}}
    

    />

    <button onClick={add} style={{backgroundColor:"skyblue",color:"white"}}>Add</button>
    <button onClick={subtract} style={{backgroundColor:"green",color:"white"}}>Subtract</button>
    <button onClick={multiply} style={{backgroundColor:"grey",color:"white"}}>Multiply</button>
    <button onClick={divide} style={{backgroundColor:"blue",color:"white"}}>Divide</button>
    <button onClick={modules} style={{backgroundColor:"orange",color:"white"}}>Modules</button>





    <h2 style={{backgroundColor:"violet",color:"white"}}>Result:{result}</h2>


   </div>
  );
}
export default Calculator;
