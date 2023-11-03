import React, { useState } from 'react';
import CartItem from "../components/CartItem";
import {Navbar} from "../components/Navbar";
import {Footer} from "../components/Footer";
import "./pagesStyles/Cart.css"
const Cart = () => {
    const [cartItems, setCartItems] = useState([]);

    const removeFromCart = (productId) => {
        const updatedCart = cartItems.filter((item) => item.id !== productId);
        setCartItems(updatedCart);
    };

    const validateCart = () => {
        // Mettez ici votre logique de validation du panier
        alert('Panier validé !');
    };
    {

        return (
<div>
    <Navbar/>
            <div className="cart">
                <h2>Votre Panier</h2>

<table>
    <thead>
    <tr>
        <th></th>
        <th colSpan={3}>Article</th>
        <th>quantités</th>
        <th>Taille</th>
        <th>prix HT</th>
        <th>prix ttc</th>
    </tr>
    </thead>
    <tbody>
    <tr><td></td><td></td><td></td><td></td><td></td>
        {cartItems.map((item) => (
            <CartItem key={item.id} item={item} removeFromCart={removeFromCart}/>
        ))}
    </tr>
    </tbody>
</table>
                    {cartItems.map((item) => (
                        <CartItem key={item.id} item={item} removeFromCart={removeFromCart}/>
                    ))}
                <button onClick={validateCart}>Valider le Panier</button>
            </div>
    <Footer/>
</div>
        );
    }
};


export default Cart;