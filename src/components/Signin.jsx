import axios from 'axios'
import React,{ useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signin = () => {

  const navigate=useNavigate()
  // 2 states to hold data
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  const[loading,setLoading]=useState("")
  const[success,setSuccess]=useState("")
  const[error,setError]=useState("")
  

  const handleSubmit=async(e)=>{
    e.preventDefault()
    setLoading("Please Wait")

    const formData=new FormData
    formData.append("email",email)
    formData.append("password",password)

    try {
      const response=await axios.post("https://trevor12.alwaysdata.net/api/signin",formData)
      setLoading("")
      if(response.data.user){
        setSuccess(response.data.Message)
        navigate('/getproduct')
      }
      else{
        setError(response.data.Message)
        
      }
      setLoading("")
    } catch (error) {
      setLoading("")
      setError(error.message)
      
    }

  }

  
  return (
    <div className='row justify-content-center mt-4'>
      <div className='col-md-6 card shadow p-4'>
      <h1>Signin</h1>
      <h2 className="text-primary">{loading}</h2>
      <h2 className="text-success">{success}</h2>
      <h2 className="text-danger">{error}</h2>

      <form onSubmit={handleSubmit}>
          
          <input type="email" placeholder="Enter Email" className="form-control" onChange={(e)=>setEmail(e.target.value)} required/> <br />
          <input type="password" name="" id="" placeholder="Enter Password" className="form-control" onChange={(e)=>setPassword(e.target.value)} required/> <br />
          <input type="submit" value="Sign in" className="btn btn-outline-primary w-100" />
        </form>
        <p>Don't have an account? <Link to="/signup">Signup</Link></p>
      </div>
      </div>
  )
}

export default Signin
