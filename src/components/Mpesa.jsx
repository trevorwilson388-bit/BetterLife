import React, {useState} from 'react'
import { useLocation } from 'react-router-dom'
import axios from 'axios'


const Mpesa = () => {
  const {product}=useLocation().state || {}
  const[phone,setPhone]=useState("")
  const[message,setMessage]=useState("")

   const imgurl="http://trevor12.alwaysdata.net/static/images/"

   const handleSubmit=async(e)=>{
      e.preventDefault()
      setMessage("Please wait as we process your request...")

      const formData=new FormData()
      formData.append("phone",phone)
      formData.append("amount",product.product_cost)




      const response=await axios.post("https://trevor12.alwaysdata.net/api/mpesa_payment",formData)
      setMessage(response.data.message)

      
   }

  return (
    <div className="row justify-content-center">

      <h1 className='text-success'>Lipa na Mpesa</h1>
      <h2 className='text-success'>{message}</h2>

      <div className="col-md-6">
        <div className="card shadow">
          <img src={imgurl+product.product_photo} alt="" className="m-auto"/>

          <div className="card-body mt-3">
            <h5>{product.product_name}</h5>
            <p className="text-muted">{product.product_description}</p>
            <b className="text-warning">{product.product_cost}</b>

            <form action="" onSubmit={handleSubmit}>
              <input type="tel" className="form-control" placeholder="Enter phone(254xxxxxxxxx)" onChange={(e)=>setPhone(e.target.value)}/> <br />
              <button type='submit' className='btn btn-outline-primary w-100'>Make payment</button>
            </form>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Mpesa