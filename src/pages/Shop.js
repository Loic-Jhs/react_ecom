import React from 'react';
import AllItems from '../components/AllItems';
import {Navbar} from '../components/Navbar';
import {Footer} from '../components/Footer';
import {getCookie} from "../utils/Cookies";
import {changePage} from "../utils/Utils";


const Shop = () => {
    if (getCookie("token")==='') {
        changePage('/compte')
    }
    return (
        <div>
            <Navbar/>
            <AllItems/>
            <Footer/>
        </div>
    );
};

export default Shop;