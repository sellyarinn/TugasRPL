const COFFEE_PRICE = 15000;
const BREAD_PRICE = 10000;

document
    .getElementById("calculateButton")
    .addEventListener("click", calculateOrderTotal);

function calculateOrderTotal() {
    const coffeeQuantity = getInputValue("coffeeQuantity");
    const breadQuantity = getInputValue("breadQuantity");

    if (!isValidQuantity(coffeeQuantity, breadQuantity)) {
        displayResult("Masukkan jumlah pesanan yang valid.");
        return;
    }

    const totalPrice = calculateTotalPrice(coffeeQuantity, breadQuantity);

    displayResult(`Total Pesanan: Rp ${totalPrice.toLocaleString("id-ID")}`);
}

function getInputValue(elementId) {
    return parseInt(document.getElementById(elementId).value) || 0;
}

function isValidQuantity(...quantities) {
    return quantities.every(quantity => quantity >= 0);
}

function calculateTotalPrice(coffeeQty, breadQty) {
    return (coffeeQty * COFFEE_PRICE) + (breadQty * BREAD_PRICE);
}

function displayResult(message) {
    document.getElementById("result").innerText = message;
}