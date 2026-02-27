// ./src/utils/sum_digits.js

import { assertInteger, getLastDigit, shiftDigits } from "./num_funcs.js";

/**
 * Calculates the sum of all decimal digits of an integer.
 *
 * For negative numbers, the absolute value is used.
 *
 * @param {number} value - The integer to process.
 * @returns {number} The sum of its digits.
 *
 * @example
 * sumDigits(12345);   // 15
 * sumDigits(-987);    // 24
 * sumDigits(0);       // 0
 */
function sumDigits(value) {
	assertInteger(value);

	let n = Math.abs(value);
	let sum = 0;

	while (n !== 0) {
		sum += getLastDigit(n);
		n = shiftDigits(n);
	}

	return sum;
}

export { sumDigits };
