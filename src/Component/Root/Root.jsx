import React from 'react';
import Header from '../Header/Header';
import { Outlet } from 'react-router';
import Footer from '../Footer/Footer';
import './Root.css';
import { Toaster } from 'react-hot-toast';

const Root = () => {
    return (
        <div>
            <Header></Header>
            <Toaster position="top-right"></Toaster>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Root;