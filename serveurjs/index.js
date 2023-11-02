const validateCreditCard = require('./ValideCreditCard').validateCreditCard;
const detectCardType = require('./ValideCreditCard').detectCardType;
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

app.get('/', (req, res) => {
    res.send('Bienvenue sur votre serveur Node.js avec Express !');
});

app.get(
    '/PaymentValidation',
    (req, res) => {
        const cardNumber = req.query.cardNumber;
        if (cardNumber === undefined) {
            res.send('Veuillez renseigner un numéro de carte', 400);
            return;
        }

        const cardType = detectCardType(cardNumber);
        const cardValid = validateCreditCard(cardNumber);

        let response = {
            cardType: cardType,
            cardNumber: cardNumber,
            cardValid: cardValid,
            paymentValidation: 'Paiement refusé',
            paymentValidationBoolean: false
        }

        if (cardValid && cardType !== 'Inconnu') {
            response.paymentValidation = 'Paiement accepté';
            response.paymentValidationBoolean = true;
        }

        res.send(response);
    });

const port = 3001;
app.listen(port, () => {
    console.log(`Le serveur est en écoute sur le port ${port}`);
});
