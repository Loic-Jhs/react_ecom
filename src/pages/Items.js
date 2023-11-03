import React from 'react';
import ProductDetail from "../components/ProductDetail";
import {Navbar} from "../components/Navbar";
import {Footer} from "../components/Footer";

const Items = () => {
    return (
        <div>
            <Navbar/>
            <ProductDetail/>
            <Footer/>
        </div>
    );
};

export default Items;