import { useState } from 'react'
import './App.css'
import { Routes,Route } from 'react-router-dom'
import Login from './Components/login'
import Register from './Components/Register'
import Home from './Components/home'

function App() {

  return (
    <>
   <Routes>
    <Route path='/' element={<Login/>}></Route>
    <Route path='/register' element={<Register/>}></Route>
    <Route path='/Home' element={<Home/>}></Route>
   </Routes>
    </>
  )
}

export default App
