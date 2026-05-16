import React from 'react';
import { useState } from 'react';

 function Login() {
    const[passwaord,setPassword]=useState("");
    const[email,setEmail]=useState("");

function handleLogin(e){
    e.preventDefault();
    if (passwaord === "" || email === ""){
         alert("please enter details")
         return;
        }
    if (email ==="naveen@gmail.com" && passwaord === "1234"){
        alert("login successfully completed");
    }
    else{
        alert("invalid password or email")}
    }
    return (
        <div style={{textAlign:"center",backgroundColor:"green",color:"white",marginTop:"60px"}}>
            <h2 style={{backgroundColor:"orange",color:"white",textAlign:"center"}}>Login Form</h2>
            <form onSubmit={handleLogin}>
                <input
                type="email"
                placeholder="Enter your Email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                >
                </input>
                <br/> <br/>

                <input
                type="password"
                placeholder="Enter your Password"
                value={passwaord}
                onChange={(e)=>setPassword(e.target.value)}
                >

                </input>
                <br/> <br/>

                <button type="submit">Login</button>

            </form>

        </div>
    
  );
  }

export default Login;
