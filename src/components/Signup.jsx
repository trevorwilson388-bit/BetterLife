import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {
  // create the 4 states
  const [username,setUsername]=useState("")
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")
  const [phone,setPhone]=useState("")

  // 3 states
  const [loading,setLoading]=useState("")
  const [success,setSuccess]=useState("")
  const [error,setError]=useState("")

  // create a function to handle submit
    const handleSubmit=async(e)=>{
      e.preventDefault()

        // set loading
        setLoading("Please wait...")

        // prepare your data
        const formData=new FormData()

        formData.append("username",username)
        formData.append("email",email)        
        formData.append("password",password)            
        formData.append("phone",phone)
        
        try{
          const response=await axios.post("https://trevor12.alwaysdata.net/api/signup",formData)
          setSuccess(response.data.Message)
          setLoading("")
          
          // set fields to empty
          setUsername("")
          setEmail("")
           setPassword("")
           setPhone("")
          

        } catch (error) {
          
          setError(error.message)
          setLoading("")


        }

    }

  return (
    <div className='row justify-content-center mt-4'>
      <div className="col-md-6 card shadow p-4 ">
        <h1>Signup</h1>
        {/* binding */}        
        <h2 className="text-primary">{loading}</h2>
        <h2 className="text-success">{success}</h2>
        <h2 className="text-danger">{error}</h2>

        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Enter username" className="form-control" onChange={(e)=>setUsername(e.target.value)} required/> <br />
          <input type="email" placeholder="Enter Email" className="form-control" onChange={(e)=>setEmail(e.target.value)} required/> <br />
          <input type="password" name="" id="" placeholder="Enter Password" className="form-control" onChange={(e)=>setPassword(e.target.value)} required/> <br />
          <input type="text" name="" id="" placeholder="Enter Phone" className="form-control" onChange={(e)=>setPhone(e.target.value)} required/> <br />
          <input type="submit" value="Sign up" className="btn btn-outline-primary w-100" />
        </form>
        <p>Already have an account? <Link to='/signin'>Signin</Link></p>
      </div>

    </div>
  )
}

export default Signup
