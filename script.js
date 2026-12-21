// PennyTrack: all transaction data is stored in the browser using localStorage.
const STORAGE_KEY = "pennyTrackTransactions";
let transactions = loadTransactions();

const form = document.querySelector("#transactionForm");
const descriptionInput = document.querySelector("#description");
const amountInput = document.querySelector("#amount");
const typeInput = document.querySelector("#type");
const categoryInput = document.querySelector("#category");
const dateInput = document.querySelector("#date");
const formError = document.querySelector("#formError");
const transactionList = document.querySelector("#transactionList");
const filterType = document.querySelector("#filterType");
const searchInput = document.querySelector("#searchInput");

const money = amount => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", minimumFractionDigits: 2
}).format(amount);

function loadTransactions() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveTransactions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function setDefaultDate() {
  const today = new Date();
  const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString().split("T")[0];
  dateInput.value = localDate;
}

function updateSummary() {
  // reduce() calculates totals from the current transaction array.
  const { income, expenses } = transactions.reduce((totals, item) => {
    if (item.type === "income") totals.income += item.amount;
    else totals.expenses += item.amount;
    return totals;
  }, { income: 0, expenses: 0 });

  document.querySelector("#totalIncome").textContent = money(income);
  document.querySelector("#totalExpenses").textContent = money(expenses);
  document.querySelector("#balance").textContent = money(income - expenses);
}

function renderTransactions() {
  const selectedType = filterType.value;
  const query = searchInput.value.trim().toLowerCase();
  const visibleTransactions = transactions
    .filter(item => selectedType === "all" || item.type === selectedType)
    .filter(item => `${item.description} ${item.category}`.toLowerCase().includes(query))
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt);

  document.querySelector("#transactionCount").textContent =
    `${transactions.length} ${transactions.length === 1 ? "record" : "records"}`;

  transactionList.innerHTML = "";
  if (visibleTransactions.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    const hasTransactions = transactions.length > 0;
    empty.innerHTML = `<div class="empty-icon">✧</div>
      <h3>${hasTransactions ? "No matching transactions" : "No transactions yet"}</h3>
      <p>${hasTransactions ? "Try a different search or filter." : "Your money story starts with the first entry. Add a transaction to see it here."}</p>`;
    transactionList.append(empty);
    return;
  }

  visibleTransactions.forEach(item => {
    const row = document.createElement("article");
    row.className = "transaction-item";
    const sign = item.type === "income" ? "+" : "−";
    const symbol = item.type === "income" ? "↗" : "↘";
    row.innerHTML = `
      <div class="transaction-symbol ${item.type}" aria-hidden="true">${symbol}</div>
      <div class="transaction-info">
        <p class="transaction-name"></p>
        <p class="transaction-meta"></p>
      </div>
      <div class="transaction-right">
        <span class="transaction-amount ${item.type}">${sign}${money(item.amount)}</span>
        <button class="delete-button" type="button" aria-label="Delete transaction" title="Delete transaction">×</button>
      </div>`;
    // textContent prevents user-entered descriptions from being interpreted as HTML.
    row.querySelector(".transaction-name").textContent = item.description;
    row.querySelector(".transaction-meta").textContent = `${item.category} · ${formatDate(item.date)}`;
    row.querySelector(".delete-button").addEventListener("click", () => deleteTransaction(item.id));
    transactionList.append(row);
  });
}

function formatDate(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric"
  });
}

function deleteTransaction(id) {
  transactions = transactions.filter(item => item.id !== id);
  saveTransactions();
  updateUI();
}

function updateUI() {
  updateSummary();
  renderTransactions();
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);
  const type = typeInput.value;
  const category = categoryInput.value;
  const date = dateInput.value;

  if (!description || !amountInput.value || !category || !date) {
    formError.textContent = "Please complete every field before adding the transaction.";
    return;
  }
  if (!Number.isFinite(amount) || amount <= 0) {
    formError.textContent = "Please enter an amount greater than ₹0.";
    amountInput.focus();
    return;
  }

  const newTransaction = {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    description, amount, type, category, date, createdAt: Date.now()
  };
  transactions.push(newTransaction);
  saveTransactions();
  updateUI();
  form.reset();
  setDefaultDate();
  typeInput.value = "expense";
  formError.textContent = "";
  descriptionInput.focus();
});

filterType.addEventListener("change", renderTransactions);
searchInput.addEventListener("input", renderTransactions);

document.querySelector("#themeToggle").addEventListener("click", event => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  event.currentTarget.textContent = isDark ? "☀" : "☾";
  event.currentTarget.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  localStorage.setItem("pennyTrackTheme", isDark ? "dark" : "light");
});

function restoreTheme() {
  const isDark = localStorage.getItem("pennyTrackTheme") === "dark";
  document.body.classList.toggle("dark", isDark);
  document.querySelector("#themeToggle").textContent = isDark ? "☀" : "☾";
}

document.querySelector("#exportBtn").addEventListener("click", () => {
  if (transactions.length === 0) {
    alert("There are no transactions to export yet.");
    return;
  }
  const headers = ["Description", "Amount (INR)", "Type", "Category", "Date"];
  const rows = transactions.map(({ description, amount, type, category, date }) =>
    [description, amount, type, category, date].map(value =>
      `"${String(value).replaceAll('"', '""')}"`
    ).join(",")
  );
  const csv = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "pennytrack-transactions.csv";
  link.click();
  URL.revokeObjectURL(url);
});

document.querySelector("#todayLabel").textContent =
  new Date().toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

setDefaultDate();
restoreTheme();
updateUI();
