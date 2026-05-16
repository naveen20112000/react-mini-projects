import React from 'react';
import { useState } from 'react';

function Logins() {
    const[password,setPassword]=useState("");
    const[email,setEmail]=useState("");
    const[message,setMessage]=useState("");

function handleLogin(e){
    e.preventDefault();
    if(!password || !email){
        setMessage("Please fill all fields")
        return;
    }
    if(email==="naveen@gmail.com" && password ==="12345" ){
        localStorage.setItem("isLoggedIn","true");
        setMessage("Login Successfull")
    }
    else{
        setMessage("Invalid password or email")
    }
}
 
  return (
    <div style={{textAlign:"center",backgroundColor:"grey",marginTop:"60px",color:"white"}}>
        <h2 style={{textAlign:"center",backgroundColor:"skyblue"}}>Login Credintial</h2>
        <form onSubmit={handleLogin}>
            <input
            type='email'
            value={email}
            placeholder='Enter the email'
            onChange={(e)=>setEmail(e.target.value)} 
            />
            <br/><br/>

            <input 
            type='password'
            value={password}
            placeholder='Enter the password'
            onChange={(e)=>setPassword(e.target.value)}
            />
            <br/><br/>
            <button type="submit">Submit</button>

        </form>
        <p>{message}</p>

    </div>
  );
}
export default Logins;
