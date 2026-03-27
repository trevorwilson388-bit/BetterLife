import logo from './logo.svg';
import './App.css';
import Signup from './components/Signup';
import Signin from './components/Signin';
import AddProduct from './components/AddProduct';
import GetProduct from './components/GetProduct';
import Mpesa from './components/Mpesa';
import { BrowserRouter, NavLink, Link, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';




function App() {
  return (
    < BrowserRouter>
    <div className="App">
      <header className="App-header">
        <Navbar></Navbar>
        

      </header>
      <Routes>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/signin' element={<Signin/>}/>
        <Route path='/addproduct' element={<AddProduct/>}/>
        <Route path='/getproduct' element={<GetProduct/>}/>
        <Route path='/mpesa' element={<Mpesa/>}/>

      </Routes>
      <div className="row bg-primary text-white ">
        <div className="col-md-4">
          <p>Contact Us</p>
          <form action="">
            <input type="email" placeholder='Enter your email' /> <br /><br />
            <textarea name="" id="" cols="30" rows="2" placeholder='Leave a comment'></textarea><br /><br />
            <input type="button" value="send message" className="btn btn-outline-primary"/><br /><br />
          </form>
        </div>
        <div className='col-md-4'>
          <h4 className='text-center'>Stay connected</h4>
                <a href="https://facebook.com">
                    <img src="facebook.png" alt="fb" height="100px" width="100px"></img>
                </a>
                <a href="https://instagram.com">
                    <img src="instagram.png" alt="in" height="100px" width="100px"></img>
                </a>
                <a href="https://x.com">
                    <img src="x.png" alt="x" height="100px" width="100px"></img>
                </a><br/>
                <p className="text-dark">To reach us access our social media pages, namely: Instagram, Tiktok,X, and Facebook.</p>
            </div>
            <div className='col-md-4'>
              <h2>About us</h2>
              <p>BetterLife is the longest established website concerning health matters. We offer a variety of options to pick from including: home remedies, ointments, healthcare advice and Q&A support regarding your concerns. </p>
            </div>
    
      </div>
      <footer className='text-center bg-dark text-white  fixed-bottom
  '>
      <h5>Developed by Trevor.&copy; 2026 All Rights Reserved</h5>
    </footer>

    </div>

    
    </BrowserRouter>
    
  );
  
}


export default App;
