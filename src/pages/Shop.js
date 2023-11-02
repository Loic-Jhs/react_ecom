import React from 'react';
import AllItems from '../components/AllItems';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';


const Shop = () => {
  return (
    <div>
      <Navbar />
        <AllItems />
      <Footer />
    </div>
  );
};

export default Shop;