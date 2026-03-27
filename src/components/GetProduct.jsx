import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const GetProduct = () => {
  const navigate=useNavigate()

  const[products,setProducts]=useState([])

  const[loading,setLoading]=useState("")
  const[error,setError]=useState("")

  const getProduct=async()=>{
    setLoading("Please wait we are retrieving the products...")

    try{
      const response=await axios.get("https://trevor12.alwaysdata.net/api/get_product")
      setLoading("")
      setError("")
      setProducts(response.data)
      
    }catch (error){
      setLoading("")
      setError(error.message)
    }
  }

   useEffect(()=>{
    getProduct()
   },[])

   const imgurl="http://trevor12.alwaysdata.net/static/images/"

  return (
      
    <div className='row'>
                      <div className="col-md-12"> <br />
              <div className="carousel slide" data-bs-ride="carousel" id="mycarousel">
                <div className="carousel-inner">
                   <div className="carousel-item">
                    <img src="tumeric.jpeg" alt="slide 1" className="w-100 d-block" height="250px"/>
                   </div>
                    <div className="carousel-item">
                      <img src="Traditional Medicinals:.jpeg"alt="slide 2" className="w-100 d-block" height="250px"/>
                       </div>

                       <div className="carousel-item active">
                        <img src="thomas-le-pRJhn4MbsMM-unsplash.jpg" alt="slide 3" className="w-100 d-block" height="250px"/>
                        </div>

                         <div className="carousel-item">
                          <img src="sara-scarpa-AJFQGDaFP-s-unsplash.jpg" alt="slide 4" className="w-100 d-block" height="250px"/>
                         </div>
                       <a href="#mycarousel" className="carousel-control-prev" data-bs-slide="previous">
                        <span className="carousel-control-prev-icon bg-danger"></span>
                       </a>
                       <a href="#mycarousel" className="carousel-control-next" data-bs-slide="next"               >
                        <span className="carousel-control-next-icon bg-danger"></span>
                       </a>
                    </div>
                </div>
              </div>
      <h2 className="mt-3">Available Products</h2>
      <h2 className="text-warning">{loading}</h2>
        <h2 className="text-danger">{error}</h2>
      {/* map the array */}
      {products.map((product)=>(
      <div className="col-md-3 justify-content-center p-2">
        <div className="card shadow h-100">
          <img src={imgurl+product.product_photo} alt=""height="250px" />

          <div className="card-body">
            <h5 className="mt-3">{product.product_name}</h5>
             <p className="text-muted">{product.product_description}</p>
          </div>
          
           
            <div className='card-footer'>
            <b className="text-warning">Ksh.{product.product_cost}</b> <br />
            

            <button className="w-100 btn btn-outline-primary" onClick={()=>navigate("/mpesa",{state:{product}})}>Purchase now</button>
          </div>
          
        </div>
      </div>
      ))}
    </div>
  )
}

export default GetProduct
