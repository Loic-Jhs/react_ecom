import React from 'react';
import Payment from '../components/Payment';
import {Navbar} from "../components/Navbar";
import {Footer} from "../components/Footer";

const PaymentPage = () => {
    return (
        <div>
            <Navbar/>
            {/* Votre Navbar et autres contenus */}
                <Payment />
            <Footer/>
        </div>
    );
};

export default PaymentPage;