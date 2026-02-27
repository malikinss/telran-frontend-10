// ./src/utils/num_funcs.js

/**
 * Ensures that the provided value is a finite integer.
 *
 * @param {unknown} value - Value to validate.
 * @throws {TypeError} If the value is not a finite integer.
 */
function assertInteger(value) {
	if (
		typeof value !== "number" ||
		!Number.isFinite(value) ||
		!Number.isInteger(value)
	) {
		throw new TypeError("Value must be a finite integer");
	}
}

/**
 * Returns the last decimal digit of an integer.
 *
 * For negative numbers, the absolute value is used.
 *
 * @param {number} num - The input integer.
 * @returns {number} The last digit (0–9).
 *
 * @example
 * getLastDigit(123);   // 3
 * getLastDigit(-456);  // 6
 */
function getLastDigit(num) {
	assertInteger(num);
	return Math.abs(num % 10);
}

/**
 * Removes the last digit from an integer using arithmetic
 * (without string conversion or type casting).
 *
 * @param {number} num - The input integer.
 * @returns {number} The integer without its last digit.
 *
 * @example
 * shiftDigits(123);   // 12
 * shiftDigits(-987);  // -98
 */
function shiftDigits(num) {
	assertInteger(num);
	return (num - getLastDigit(num)) / 10;
}

export { assertInteger, getLastDigit, shiftDigits };
