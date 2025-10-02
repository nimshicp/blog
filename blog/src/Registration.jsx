import React from 'react'
import { useNavigate } from 'react-router-dom'

function Registration() {

 const navigate =useNavigate()

    function handleSubmit(){
      navigate('/login')
    }


  return (
    <form onSubmit={handleSubmit} className='reg'>
        <h1>Regisgration Form</h1>
        <input className='box' type="text" placeholder='Enter your name' /><br/><br/> 
        <input className='box' type='email' placeholder='Enter your email'/><br/><br/>
        <input  className='box'type='password' placeholder='Enter your password'/><br/><br/>
        <button type='submit'>Submit</button>

    </form>
  )
}

export default Registration