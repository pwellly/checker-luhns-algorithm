function isNumeric(val) {
    return typeof val === "string" && val.trim() !== "" && Number.isFinite(Number(val));
}

function sum(a, b) {
    const resultDisplay = document.getElementById('resultsum');

    if (!isNumeric(a) || !isNumeric(b)) {
        resultDisplay.textContent = "THAT IS NOT A NUMBER!";
        return;
    }

    let total = Number(a) + Number(b);
    resultDisplay.textContent = total;
}

