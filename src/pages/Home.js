import React from 'react';
import { Navbar } from '../components/Navbar';
import {Footer} from "../components/Footer";
import HomeComponent from '../components/HomeComponent';

const Home = () => {
    if (window.location.pathname !== '/home') {
        window.location.href = '/home'
    }
    return (
        <div className='body'>
            <Navbar />
            <HomeComponent />
            <Footer />
        </div>
    );
};

export default Home;