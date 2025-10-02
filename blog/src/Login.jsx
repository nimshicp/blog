import React from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
   const navigate=useNavigate()

    function handleSubmit(){
navigate('/home')
    }
  return (
    <form onSubmit={handleSubmit} className='reg'>
        <h1>Login Your Account</h1>
        <input className='box' type='email' placeholder='Enter your email'/><br/><br/>
        <input className='box' type='password' placeholder='Enter your password'/><br/><br/>
        <button type='submit'>Login</button>

    </form>
  )
}

export default Login