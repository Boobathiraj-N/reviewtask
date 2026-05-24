import React from 'react'
import api from '../services/api'
import { useState, useEffect } from 'react'



const LoginTask = () => {

    const[email,setEmail]=useState("")
    const[password,setPassword]=useState("")

    async function HandleLogin(){
        const response = await api.get("/users")
        console.log(response.data)

        const validUser = response.data.find((user)=>{
           return  user.email == email && user.password == password
        })

        if(validUser){
            alert("Login Successful")
        }
        else{
            alert("Invalid User")
        }

    }

  return (
    <div>
        <h1>Login Page </h1>
        <form autoComplete='off'>
        <input placeholder='Enter your name' 
        type="email" 
        value={email}
        autoComplete="off"
        onChange={(e)=>setEmail(e.target.value)} />

        <br></br>
        <input type="password" 
        autoComplete='new-password'
        onChange={(e)=>setPassword(e.target.value)}
        ></input>

        <br /> <br />

        <button onClick={HandleLogin}>Login</button>
        </form>
    </div>
  )
}

export default LoginTask