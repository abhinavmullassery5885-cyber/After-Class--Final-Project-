
function getBalance() {
    return Number(document.getElementById("balance").innerText);
}

function printBalance(amount) {
    document.getElementById("balance").innerText = amount;
}

function getAmount() {
    return Number(document.getElementById("amount").value);
}

function showMessage(text) {
    document.getElementById("message").innerText = text;
}

document.getElementById("credit-btn").addEventListener("click", function () {
    const amount = getAmount();

    if (validateAmount() === false) {
        return;
    }

    printBalance(getBalance() + amount);
    showMessage("Credited " + amount + " successfully.");
    document.getElementById("amount").value = "";
});

document.getElementById("debit-btn").addEventListener("click", function () {
    const amount = getAmount();

    if (validateAmount() === false) {
        return;
    }

    if (amount > getBalance()) {
        showMessage("Not enough balance.");
        return;
    }

    printBalance(getBalance() - amount);
    showMessage("Debited " + amount + " successfully.");
    document.getElementById("amount").value = "";
});

function validateAmount() {
    const typed = document.getElementById("amount").value;

    if (typed === "") {
        showMessage("Please enter an amount.");
        return false;
    } else if (Number(typed) <= 0) {
        showMessage("Amount must be more than zero.");
        return false;
    }

    return true;
}
