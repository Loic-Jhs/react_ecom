import React, {useEffect, useState} from 'react';
import {validePayment_element} from "../API/API";
import {FilterAlt} from "@mui/icons-material";

const Payment = () => {
    const [cardNumber, setCardNumber] = useState('');
    const [cardExpirationDate, setCardExpirationDate] = useState('');
    const [cardCvx, setCardCvx] = useState('');
    const [result, setResult] = useState('');
    const [resultError, setResultError] = useState(false);

    const handlePayment = () => {
        validePayment_element(cardNumber, cardExpirationDate, cardCvx).then((response) => {
            setResult(response.paymentValidation);
            setResultError(response.paymentValidationBoolean);
        }).catch((error) => {
            setResult('Erreur lors du paiement');
            setResultError(false);
        });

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
            <div id="result">
                {result}
            </div>
        </div>
    );
};

export default Payment;