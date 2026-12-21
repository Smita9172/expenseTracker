# SpendNote — Income & Expense Tracker

A responsive, browser-based personal finance tracker made with **HTML5, CSS3 and vanilla JavaScript (ES6+)**. No framework or backend is required.

## Features

- Add income and expense records with description, amount, category and date.
- Live total income, total expenses and available balance.
- Delete transactions; all totals recalculate immediately.
- Search by description/category and filter by income or expense.
- Saves transactions in browser `localStorage`, so data remains after refresh.
- Dark/light theme preference is saved in `localStorage`.
- Export transaction history as a CSV file.
- Form validation and friendly empty states.
- Responsive layout for desktop, tablet and mobile.

## Run the project

1. Download and extract the ZIP file.
2. Open the `income_expense_tracker` folder.
3. Double-click `index.html`, or open it using VS Code and the Live Server extension.
4. Add a transaction to get started.

No `npm install` or server setup is needed.

## Project structure

```text
income_expense_tracker/
├── index.html   # Page structure and accessible form
├── style.css    # Theme, layout, and responsive design
├── script.js    # Validation, calculations, storage, filters and CSV export
└── README.md    # Project documentation
```

## How it works

1. The form collects the transaction details.
2. JavaScript validates the fields and creates a transaction object.
3. The object is added to the `transactions` array and saved in `localStorage`.
4. `updateUI()` recalculates the summary and redraws the transaction list.
5. Delete, search and filter operations update the displayed records.
6. CSV export converts the saved records into a downloadable comma-separated file.

## JavaScript concepts demonstrated

- `const` and `let`, arrow functions and template literals.
- Array methods: `reduce()`, `filter()`, `forEach()` and `sort()`.
- Object destructuring in the CSV export callback.
- DOM selection, event listeners, `textContent` and dynamic element creation.
- `JSON.parse()` / `JSON.stringify()` and `localStorage`.
- Input validation, conditional logic and `Intl.NumberFormat`.

## AI assistance disclosure

AI assistance was used to help plan the interface, draft and debug code, and explain the implementation. The project should be reviewed and understood by the student before submission.

## Important note

Transaction data is stored locally in the browser on the device/profile where the app is opened. It is not synced to another device and there is no login or cloud backup. Clearing browser site data may remove saved transactions.


## Deploy with GitHub Pages

1. Create a new public repository on GitHub, for example `income-expense-tracker`.
2. Extract this project ZIP on your computer.
3. Open the extracted `income_expense_tracker` folder. The `index.html`, `style.css`, `script.js` and `README.md` files should be directly inside this folder.
4. On GitHub, open your new repository and choose **Add file → Upload files**.
5. Upload the four project files (not the ZIP itself) and commit them with a message such as `Add income and expense tracker`.
6. Open **Settings → Pages** in the repository.
7. Under **Build and deployment**, choose **Deploy from a branch**.
8. Select branch **main** and folder **/(root)**, then click **Save**.
9. Wait for GitHub Pages to publish the site. Your live URL will usually be `https://YOUR-USERNAME.github.io/income-expense-tracker/`.

If you later update the project, commit and push the changed files to the same branch. GitHub Pages will publish the update automatically.

## Screenshots for submission

After running the site, add your own screenshots to a folder named `screenshots` and link them here if your instructor requires evidence. Do not use sample or fabricated screenshots.
