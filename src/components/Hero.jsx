import React, { useEffect, useState } from 'react'
import "./Hero.css";
import SearchBar from './SearchBar';

const Hero = () => {
  return (
    <div className='hero container'>
        <div className='hero-text'>
            <h1>
                <span>C</span>
                <span>r</span>
                <span>i</span>
                <span>c</span>
                <span>Z</span>
                <span>
                    <img src="/ball.png"/>
                </span>
                <span>n</span>
                <span>e</span>
            </h1>
            <button className='btn'
            >GET START
            </button>
        </div>
    </div>
  )
}

export default Hero