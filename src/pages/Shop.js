import React from 'react';
import AllItems from '../components/AllItems';
import {Navbar} from '../components/Navbar';
import {Footer} from '../components/Footer';
import {getCookie} from "../utils/Cookies";
import {changePage} from "../utils/Utils";
import Cart from "./Cart";


const Shop = () => {
    if (getCookie("token")==='') {
        changePage('/compte')
    }
    return (
        <div>
            <Navbar/>
            <AllItems/>
            <Cart/>
            <Footer/>
        </div>
    );
};

export default Shop;