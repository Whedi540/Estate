import React from 'react'
import Header from './Components/Header'
import About from './Components/About'
import Projects from './Components/Projects'
import Testominals from './Components/Testominals'
import Contact from './Components/Contact'
import { ToastContainer } from 'react-toastify';
import Footer from './Components/Footer'

const App = () => {
  return (
    <div>
      <ToastContainer/>
      <Header/>
      <About/>
      <Projects/>
      <Testominals/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App
