import React from 'react';
import { Navbar } from '../components/Navbar';
import {Footer} from "../components/Footer";
import HomeComponent from '../components/HomeComponent';

const Home = () => {
    return (
        <div className='body'>
            <Navbar />
            <HomeComponent />
            <Footer />
        </div>
    );
};

export default Home;