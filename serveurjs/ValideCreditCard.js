/**
 * Validate credit card number
 * @param cardNumber string card number
 * @returns {boolean} true for valid number and false for invalid number
 */
function validateCreditCard(cardNumber) {
    // Delete spaces and dashes from card number
    cardNumber = cardNumber.replace(/[\s-]/g, '');

    // Check if card number contains only digits
    if (!/^\d+$/.test(cardNumber)) {
        return false;
    }

    // Check card length min and max (usually 13 to 19 digits)
    if (cardNumber.length < 13 || cardNumber.length > 19) {
        return false;
    }

    // Check validity using Luhn algorithm
    let sum = 0;
    let doubleUp = false;
    for (let i = cardNumber.length - 1; i >= 0; i--) {
        let digit = parseInt(cardNumber.charAt(i), 10);
        if (doubleUp) {
            digit *= 2;
            if (digit > 9) {
                digit -= 9;
            }
        }
        sum += digit;
        doubleUp = !doubleUp;
    }

    return sum % 10 === 0;
}

/**
 * Détect the type of card from card number
 * @param cardNumber string card number
 * @returns {string} type of card
 */
function detectCardType(cardNumber) {
    const visaPattern = /^4/;
    const mastercardPattern = /^5[1-5]/;
    // Add other card patterns here as needed

    if (visaPattern.test(cardNumber)) {
        return 'Visa';
    } else if (mastercardPattern.test(cardNumber)) {
        return 'MasterCard';
        // Add other card types here
    } else {
        return 'Inconnu';
    }
}

module.exports = {
    validateCreditCard,
    detectCardType,
};