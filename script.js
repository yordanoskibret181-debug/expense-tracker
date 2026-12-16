```javascript
// Get HTML elements
const form = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");

const balanceElement = document.getElementById("balance");
const incomeElement = document.getElementById("income");
const expensesElement = document.getElementById("expenses");

const transactionList = document.getElementById("transaction-list");
const searchInput = document.getElementById("search");

// Load saved transactions
let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

// Format money
function formatMoney(amount) {
    return amount.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }) + " ETB";
}

// Save transactions
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

// Calculate financial summary
function updateSummary() {

    const income = transactions
        .filter(transaction => transaction.type === "income")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const expenses = transactions
        .filter(transaction => transaction.type === "expense")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const balance = income - expenses;

    balanceElement.textContent = formatMoney(balance);
    incomeElement.textContent = formatMoney(income);
    expensesElement.textContent = formatMoney(expenses);
}

// Display transactions
function displayTransactions(searchText = "") {

    transactionList.innerHTML = "";

    const filteredTransactions = transactions.filter(transaction =>
        transaction.description.toLowerCase().includes(searchText.toLowerCase()) ||
        transaction.category.toLowerCase().includes(searchText.toLowerCase())
    );

    if (filteredTransactions.length === 0) {
        transactionList.innerHTML =
            '<p class="empty-message">No transactions found.</p>';
        return;
    }

    filteredTransactions.forEach(transaction => {

        const transactionElement = document.createElement("div");
        transactionElement.className = "transaction";

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = transaction.description;

        const category = document.createElement("p");
        category.textContent = transaction.category;

        details.appendChild(title);
        details.appendChild(category);

        const rightSide = document.createElement("div");

        const amount = document.createElement("strong");
        amount.textContent =
            (transaction.type === "income" ? "+" : "-") +
            formatMoney(transaction.amount);

        amount.className =
            transaction.type === "income" ? "income" : "expense";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function () {
            deleteTransaction(transaction.id);
        });

        rightSide.appendChild(amount);
        rightSide.appendChild(document.createElement("br"));
        rightSide.appendChild(deleteButton);

        transactionElement.appendChild(details);
        transactionElement.appendChild(rightSide);

        transactionList.appendChild(transactionElement);
    });
}

// Add new transaction
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;

    if (!description || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid description and amount.");
        return;
    }

    const newTransaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type,
        category: category
    };

    transactions.push(newTransaction);

    saveTransactions();
    updateSummary();
    displayTransactions(searchInput.value);

    form.reset();
});

// Delete transaction
function deleteTransaction(id) {

    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    saveTransactions();
    updateSummary();
    displayTransactions(searchInput.value);
}

// Search transactions
searchInput.addEventListener("input", function() {
    displayTransactions(searchInput.value);
});

// Initial display
updateSummary();
displayTransactions();
```