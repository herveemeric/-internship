// =======================
// CURRENCY DATA (mock)
// =======================
let rates = {
    USD: 1,
    RWF: 1300,
    EUR: 0.9,
    KES: 150,
    GBP: 0.8
};

// =======================
// CONVERTER FUNCTIONS
// =======================
function convertCurrency() {
    let amount = document.getElementById("amount");
    let from = document.getElementById("from");
    let to = document.getElementById("to");
    let resultBox = document.getElementById("result");

    if (!amount || !from || !to || !resultBox) return;

    let value = amount.value;

    if (value === "" || value <= 0) {
        alert("Enter valid amount");
        return;
    }

    showLoader(true);

    setTimeout(() => {
        let result = (value / rates[from.value]) * rates[to.value];

        resultBox.innerHTML =
            `${value} ${from.value} = ${result.toFixed(2)} ${to.value}`;

        saveHistory(value, from.value, to.value, result);
        showLoader(false);
    }, 800);
}

// =======================
// SWAP
// =======================
function swapCurrency() {
    let from = document.getElementById("from");
    let to = document.getElementById("to");

    if (!from || !to) return;

    let temp = from.value;
    from.value = to.value;
    to.value = temp;
}

// =======================
// LOADER
// =======================
function showLoader(show) {
    let loader = document.getElementById("loader");
    if (!loader) return;

    loader.style.display = show ? "block" : "none";
}

// =======================
// HISTORY SYSTEM
// =======================
function saveHistory(amount, from, to, result) {
    let history = JSON.parse(localStorage.getItem("history")) || [];

    let item = {
        amount: amount,
        from: from,
        to: to,
        result: result,
        date: new Date().toLocaleString()
    };

    history.push(item);
    localStorage.setItem("history", JSON.stringify(history));
}

function loadHistory() {
    let list = document.getElementById("historyList");
    if (!list) return;

    let history = JSON.parse(localStorage.getItem("history")) || [];

    list.innerHTML = "";

    history.reverse().forEach(item => {
        let div = document.createElement("div");
        div.className = "history-item";

        div.innerHTML = `
            ${item.amount} ${item.from} → 
            ${item.result.toFixed(2)} ${item.to}
            <br><small>${item.date}</small>
        `;

        list.appendChild(div);
    });
}

function clearHistory() {
    localStorage.removeItem("history");
    loadHistory();
}

// =======================
// SEARCH HISTORY
// =======================
function filterHistory() {
    let input = document.getElementById("search");
    if (!input) return;

    let value = input.value.toUpperCase();
    let items = document.querySelectorAll(".history-item");

    items.forEach(item => {
        item.style.display =
            item.innerText.toUpperCase().includes(value)
                ? "block"
                : "none";
    });
}

// =======================
// DARK MODE
// =======================
function toggleMode() {
    document.body.classList.toggle("dark");

    let mode = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("mode", mode);
}

// =======================
// DEFAULT CURRENCY
// =======================
function saveDefaultCurrency() {
    let select = document.getElementById("defaultCurrency");
    if (!select) return;

    localStorage.setItem("defaultCurrency", select.value);
    alert("Saved!");
}

function loadDefaultCurrency() {
    let currency = localStorage.getItem("defaultCurrency");

    let from = document.getElementById("from");
    if (currency && from) {
        from.value = currency;
    }
}

// =======================
// ACTIVE NAV LINK
// =======================
function setActiveNav() {
    let links = document.querySelectorAll("nav a");

    links.forEach(link => {
        if (link.href === window.location.href) {
            link.classList.add("active");
        }
    });
}

// =======================
// LOAD SETTINGS
// =======================
function loadSettings() {
    let mode = localStorage.getItem("mode");
    if (mode) {
        document.body.className = mode;
    }

    loadDefaultCurrency();
}

// =======================
// RUN ON LOAD (ALL PAGES)
// =======================
window.onload = function () {
    loadSettings();
    loadHistory();
    setActiveNav();
};