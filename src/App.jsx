import { useState } from 'react'
import './App.css'
import { Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'

function App() {

  return (
    <>
      <nav>
        <Navbar />
      </nav>
      <Outlet />
    </>
  )
}

export default App
