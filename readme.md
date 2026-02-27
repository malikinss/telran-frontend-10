# Homework 10 – Sum of Digits & Lucky Number

## Task Definition

The goal of Homework 10 is to implement **two number utility functions** in **ESM format**:

1. `sumDigits(n)` – calculates the sum of all decimal digits of an integer.
    - Works for negative numbers.
    - Example:
        ```js
        sumDigits(12345); // 15
        ```

2. `luckyNumber(num)` – determines whether a number is "lucky".
    - A number is lucky if the sum of digits in **odd positions** equals the sum in **even positions**.
    - Position counting starts from the **rightmost digit** (position 1).
    - Example:
        ```js
        luckyNumber(123871); // true
        luckyNumber(124871); // false
        ```

---

## 📝 Description

This project provides a **set of number utility functions** for digit operations:

- **`sumDigits`** – sums all digits of an integer using arithmetic operations only.
- **`luckyNumber`** – checks the "luckiness" of a number based on the sum of digits at odd/even positions.
- **Helper functions (`num_funcs.js`)** – for integer validation, extracting last digit, and shifting digits without type casting.

Project structure:

```

./src/
├─ homework.js               # Demonstration / main entry
├─ utils/
│   ├─ sum_digits.js         # sumDigits function
│   ├─ lucky_number.js       # luckyNumber function
│   └─ num_funcs.js          # helper functions for digit manipulation
└─ index.html                 # HTML entry point for browser demo

```

---

## 🎯 Purpose

The homework focuses on:

1. **Arithmetic manipulation** – digit extraction and summing without string conversion or type casting.
2. **Integer validation** – ensuring only finite integers are processed.
3. **Algorithmic logic** – calculating sums for odd/even positions to define "lucky" numbers.
4. **ESM modularity** – using modern JavaScript modules for clean project structure.

---

## 🔍 How It Works

1. **`sumDigits(n)`**
    - Validates that `n` is a finite integer.
    - Iteratively extracts the last digit using `getLastDigit`.
    - Removes the last digit using `shiftDigits`.
    - Accumulates the sum until the number becomes 0.

2. **`luckyNumber(num)`**
    - Validates that `num` is a finite integer.
    - Iterates through digits from right to left.
    - Sums digits at odd positions separately from even positions.
    - Returns `true` if the sums are equal, otherwise `false`.

3. **Helper functions (`num_funcs.js`)**
    - `assertInteger(value)` – ensures the input is a finite integer.
    - `getLastDigit(num)` – returns the last decimal digit (absolute value).
    - `shiftDigits(num)` – removes the last digit using arithmetic only.

4. **Demo**
    - `homework.js` demonstrates the usage of both functions.
    - Outputs results to the console for sample numbers.

---

## 📜 Output Example

### ✅ Sum of digits

```js
import { sumDigits } from "./utils/sum_digits.js";

console.log(sumDigits(12345)); // 15
console.log(sumDigits(-987)); // 24
```

### ✅ Lucky number

```js
import { luckyNumber } from "./utils/lucky_number.js";

console.log(luckyNumber(123871)); // true
console.log(luckyNumber(124871)); // false
```

---

## 📦 Usage

1. Include `homework.js` as a module in HTML:

```html
<script
	type="module"
	src="./homework.js"
></script>
```

2. Or import functions directly in other modules:

```js
import { sumDigits } from "./utils/sum_digits.js";
import { luckyNumber } from "./utils/lucky_number.js";

const total = sumDigits(54321);
const isLucky = luckyNumber(123871);
console.log(total, isLucky);
```

---

## ✅ Dependencies

- Modern browser or Node.js environment with **ESM support**.

No external libraries required.

---

## 📊 Project Status

**Status:** ✅ Completed

- `sumDigits` and `luckyNumber` implemented with full integer validation.
- Supports negative numbers.
- Uses arithmetic operations only (no typecasting or string conversion).
- Demonstration script `homework.js` prints example outputs.

---

## 📄 License

MIT License

---

## 🧮 Conclusion

This project demonstrates **basic arithmetic manipulation in JavaScript**:

- Clean, reusable ESM modules.
- Robust validation of inputs.
- Algorithmic calculation of digit sums and lucky numbers.
- Easy to extend for additional number utilities.

---

Made with ❤️ and `JavaScript` by **Sam-Shepsl Malikin** 🎓
