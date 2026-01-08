# Calculator App 🧮

A responsive, keyboard-enabled calculator built using **HTML, CSS, and Vanilla JavaScript**.  
It supports basic arithmetic operations with safe expression evaluation, making it suitable for learning and practice projects.

---

## 🚀 Features

- ➕➖✖️➗ Basic arithmetic operations
- 🔢 Decimal number support
- ⌨️ Full keyboard support
- ⬅️ Backspace delete
- 🧹 Clear (`C`) functionality
- ❌ Division-by-zero handling
- 📱 Responsive layout
- 🔒 Safe calculation logic (no `eval()`)

---

## 🛠️ Tech Stack

- **HTML5** – Structure
- **CSS3** – Styling & responsiveness
- **JavaScript (Vanilla)** – Logic & interactivity
- **Bootstrap 5 (CDN)** – Theme support (dark mode)

---

## 📂 Project Structure

calculator-app/
│
├── index.html
├── style.css
├── script.js
└── README.md

---

## 🎮 Keyboard Controls

| Key         | Action                |
| ----------- | --------------------- |
| `0 – 9`     | Number input          |
| `+ - * /`   | Operators             |
| `.`         | Decimal               |
| `Enter`     | Calculate result      |
| `Backspace` | Delete last character |
| `Esc`       | Clear display         |

---

## 🧠 How It Works

- User input is stored as a string expression.
- The expression is tokenized using RegEx.
- Operator precedence is handled using a stack-based approach.
- Errors such as invalid input or division by zero are safely caught.

---

## 🧪 Example

Input: 12 + 5 \* 2
Output: 22

---
