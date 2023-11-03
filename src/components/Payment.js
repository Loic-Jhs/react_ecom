import React, { useState } from 'react';
import {validateCreditCard} from "../utils/ValideCreditCard";

const Payment = () => {
    const [cardNumber, setCardNumber] = useState('');
    const [cardExpirationDate, setCardExpirationDate] = useState('');
    const [cardCvx, setCardCvx] = useState('');

    const handlePayment = () => {
        validateCreditCard(cardNumber);
    };

    return (
        <div className="payment">
            <h2>Paiement</h2>
            <form>
                <div className="form-group">
                    <label htmlFor="cardNumber">Numéro de carte</label>
                    <input
                        type="text"
                        id="cardNumber"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="cardExpirationDate">Date d'expiration</label>
                    <input
                        type="text"
                        id="cardExpirationDate"
                        value={cardExpirationDate}
                        onChange={(e) => setCardExpirationDate(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="cardCvx">CVX</label>
                    <input
                        type="text"
                        id="cardCvx"
                        value={cardCvx}
                        onChange={(e) => setCardCvx(e.target.value)}
                    />
                </div>
                <button type="button" onClick={handlePayment}>Valider le Paiement</button>
            </form>
        </div>
    );
};

export default Payment;