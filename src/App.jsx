import React from 'react'
import Header from './Component/Header'
import About from './Component/About'
import Project from './Component/Project'
import Testimonal from './Component/Testimonal'
import Content from './Component/Content'
import { ToastContainer } from 'react-toastify';
import Footer from './Component/Footer'

const App = () => {
  return (
    <div>
      <ToastContainer/>
      <Header/>
      <About/>
      <Project/>
      <Testimonal/>
      <Content/>
      <Footer/>
    </div>
  )
}

export default App