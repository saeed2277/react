import React, { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { Link } from 'react-router-dom'
import './navbar.css'

export default function Navbar() {


const divRef = useRef(null);
useEffect(() => {
  const handleScroll = () => {
    if (window.scrollY === 0) {
      divRef.current.classList.add("scrolled");
    } else {
      divRef.current.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);



  return (
    <header>
      <nav ref={divRef} className='navbar navbar-expand-md navbar-dark fixed-top scrolled'>
        <div className="container">
          <Link className="navbar-brand text-white fw-bold " to="/">START FRAMEWORK</Link>

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-md-0">
              <li className="nav-item">
                <NavLink className="nav-link text-white" to="/about">About</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link text-white" to="/portfolio">Protfolio</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link text-white" to="/contact">Contact</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}
