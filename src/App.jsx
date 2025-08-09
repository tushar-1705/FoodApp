import React from 'react'
import HomePage from './pages/HomePage'
import Navbar from './components/Navbar'
import { ToastContainer } from 'react-toastify';
import Whyus from './components/Whyus';
import Footer from './components/Footer';
import AboutUs from './components/AboutUs';
const App = () => {
  return (
    <div>
      <Navbar/>
      <HomePage/>
       <ToastContainer position="top-right" autoClose={2000} />
       <AboutUs/>
       <Whyus/>
       <Footer/>
    </div>
  )
}

export default App
