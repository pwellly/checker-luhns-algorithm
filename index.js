const verifyBox = document.getElementById('cardNumberBox');
const verifyText = document.getElementById('result-validate');
const verifyIcon = document.getElementById('verify-icon');

// BUTTON ON CLICK
function verify(inputCardNumber) {
    const cardType = [
        ["34", "34", "AMERICAN EXPRESS (PH CREDIT)"],
        ["37", "37", "AMERICAN EXPRESS (PH CREDIT)"],
        ["300", "305", "DINERS CLUB (PH CREDIT)"],
        ["36", "36", "DINERS CLUB (PH CREDIT)"],
        ["38", "39", "DINERS CLUB (PH CREDIT)"],
        ["3528", "3589", "JCB (PH CREDIT / DEBIT)"],
        ["35", "35", "JCB (PH CREDIT / DEBIT)"],
        ["51", "55", "MASTERCARD (PH CREDIT / DEBIT)"],
        ["2221", "2720", "MASTERCARD (PH CREDIT / DEBIT)"],
        ["6011", "6011", "UNIONPAY / DISCOVER RANGE (PH)"],
        ["644", "649", "UNIONPAY / DISCOVER RANGE (PH)"],
        ["65", "65", "UNIONPAY / DISCOVER RANGE (PH)"],
        ["6221", "6229", "UNIONPAY / DISCOVER RANGE (PH)"],
        ["4", "4", "VISA (PH CREDIT / DEBIT)"]
    ];


    if (isCardValid(inputCardNumber) === true && luhnsAlgorithm(inputCardNumber) === true) {
        verifyText.textContent = "VALID CARD NUMBER!";
        verifyText.style.color = "var(--check-valid)";
        verifyBox.style.border = "solid 2px var(--check-valid)";
        verifyIcon.style.backgroundImage = "url('../img/icon-valid.png')";
    } else {
        verifyText.textContent = "INVALID CARD NUMBER!";
        verifyText.style.color = "var(--check-invalid)";
        verifyBox.style.border = "solid 2px var(--check-invalid)";
        verifyIcon.style.backgroundImage = "url('../img/icon-invalid.png')";
    }
}

// Checks whether user string inputs strictly NUMBERS. 
function isCardValid(cardNumber) {
    const cleanedCardNumber = cardNumber.replaceAll(" ", "");
    if (typeof cleanedCardNumber !== "string") {
        return false;
    }

    return /^\d{14,}$/.test(cleanedCardNumber.trim());
}

function luhnsAlgorithm(cardNumber) {
    const cleanedCardNumber = cardNumber.replaceAll(" ", "");
    let sum = 0;
    let shouldDouble = false;

    for (let i = cleanedCardNumber.length - 1; i >= 0; i--) {
        let digit = Number.parseInt(cleanedCardNumber.charAt(i), 10);
        
        if (shouldDouble) {
            digit *= 2;
            if (digit > 9) digit -= 9;
        }

        sum += digit;
        shouldDouble = !shouldDouble;
    }

    return sum % 10 == 0;
}