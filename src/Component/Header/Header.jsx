import React from 'react';
import { NavLink } from 'react-router';
import logo from '../../assets/logo.png'
import gitlogo from '../../assets/gitlogo.png'

const Header = () => {
    return (
        <div className='bg-base-100 shadow-sm'>
            <div className='w-11/12 mx-auto'>
                <div className="navbar ">
                <div className="navbar-start">
                    <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">

                        <li><NavLink to={'/'}>Home</NavLink></li>

                        <li><NavLink to={'/apps'}>Apps</NavLink></li>

                        <li><NavLink to={'/installation'}>Installation</NavLink></li>

                    </ul>
                    </div>
                    <a href='/' className="flex justify-center items-center text-xl space-x-2 font-semibold">
                        <img src={logo} alt="Logo" className='h-10 w-auto'/>
                        <h3 className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>App Store</h3>
                    </a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 font-semibold">

                        <li><NavLink to={'/'}>Home</NavLink></li>

                        <li><NavLink to={'/apps'}>Apps</NavLink></li>

                        <li><NavLink to={'/installation'}>Installation</NavLink></li>
                    </ul>
                </div>
                <div className="navbar-end">
                    <a target="_blank" href='https://github.com/sunnyonweb' className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white rounded-lg">
                        <img src={gitlogo} alt="" />
                        Contribute
                        </a>
                </div>
                </div>
            </div>
        </div>
    );
};

export default Header;