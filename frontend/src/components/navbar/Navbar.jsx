import React from 'react'
import logo from "../../assets/Amazon.webp"
import './navbar.css'
import { Link } from 'react-router-dom'


const Navbar = () => {
    return (
        <>
            <nav className="navbar">
                <div className="logo">
                    <img src={logo} alt="" />
                </div>
                <div class="search">
                    <input type="text" placeholder="Search..."/>
                    <button>🔎</button>
                </div>
                 </nav>
                <div class="subnav">
                    <a href='/'>Sell</a>
                    <a href="/about">Fashion </a>
                    <a href="/services">Home & Kitchen </a>
                    <a href="/toys">Toys & Games </a>
                    <a href="/contact">Contact</a>
                </div>

               
           


        </>
    )
}

export default Navbar
