function calculate() {

    let sum = parseFloat(document.getElementById("amount").value);
    let months = parseInt(document.getElementById("months").value);
    let rate = parseFloat(document.getElementById("rate").value);

    if (isNaN(sum) || isNaN(months) || isNaN(rate)) {
        alert("Будь ласка, заповніть всі поля!");
        return;
    }

    let monthlyRate = rate / 12 / 100;

    let payment = sum * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));
    let total = payment * months;
    let overpayment = total - sum;

    document.getElementById("monthly").innerText =
        "Щомісячний платіж: " + payment.toFixed(2) + " грн";

    document.getElementById("overpayment").innerText =
        "Переплата: " + overpayment.toFixed(2) + " грн";
}

