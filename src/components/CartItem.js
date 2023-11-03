import React from 'react';

const CartItem = ({ item, removeFromCart }) => {
    return (
        <li className="cart-item">
            <div>
                <h3>{item.name}</h3>
                <p>Prix : {item.price} €</p>
            </div>
            <button onClick={() => removeFromCart(item.id)}>Supprimer</button>
        </li>
    );
};

export default CartItem;