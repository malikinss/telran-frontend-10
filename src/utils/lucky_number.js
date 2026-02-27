// ./src/utils/lucky_number.js

import { assertInteger, getLastDigit, shiftDigits } from "./num_funcs.js";

/**
 * Determines whether a number is "lucky".
 *
 * A number is considered lucky if the sum of digits
 * at odd positions equals the sum of digits at even positions.
 * Position counting starts from the right (least significant digit).
 *
 * @param {number} value - The integer to evaluate.
 * @returns {boolean} True if the number is lucky.
 *
 * @example
 * luckyNumber(123871); // true (1+7+3 === 8+2+1)
 */
function luckyNumber(value) {
	assertInteger(value);

	let n = Math.abs(value);
	let sumOdd = 0;
	let sumEven = 0;
	let isOddPosition = true;

	while (n !== 0) {
		const digit = getLastDigit(n);

		if (isOddPosition) {
			sumOdd += digit;
		} else {
			sumEven += digit;
		}

		n = shiftDigits(n);
		isOddPosition = !isOddPosition;
	}

	return sumOdd === sumEven;
}

export { luckyNumber };
