import React from 'react';
import './Navbar.css'
import navImg from '../../assets/preview.png'
const Navbar = () => {
    return (
        <div>
            <nav className='nav-container'>
                <div className="nav-left">
                    <img src={navImg} alt="" />
                    <p>Meal Hub</p>
                </div>
                <div className="nav-right">
                    <p>Home</p>
                    <p>About</p>
                    <p>Contact</p>
                    <p>Orders</p>
                    <p>Blogs</p>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;