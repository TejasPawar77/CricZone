import React, { useEffect, useState } from 'react'
import "./Navbar.css"

const Navbar = () => {
  const [sticky, setSticky] = useState(false);

  useEffect(()=>{
    window.addEventListener('scroll ', ()=>{
      window.screenY > 50 ? setSticky(true) : setSticky(false);
      // ----- Explain -----
      // if(window.screenY > 50){
      //   setSticky(true)
      // }else{
      //   setSticky(false)
      // }
    })
  })

  return (
    <nav className='container'>
        {/* ------- Logo ------- */}
        <div className='logo'>
        <img 
        src="https://latestlogo.com/wp-content/uploads/2024/09/codechef.png" 
        alt="logo" width="100px" height="50px"/>
        </div>

        {/* --------- Navlinks --------- */}
        <div>
            <ul>
                <li>ABOUT US</li>
                <li>HOME</li>
                <li>SCORE</li>
                <li><button className='btn'>CONTACT US</button></li>
            </ul>
        </div>
    </nav>
  )
}
export default Navbar;