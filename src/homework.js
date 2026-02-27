// ./src/homework.js

import { sumDigits } from "./utils/sum_digits.js";
import { luckyNumber } from "./utils/lucky_number.js";

/**
 * Demonstrates utility functions usage.
 */
function main() {
	const numberForSum = 12345;
	const luckyCandidate1 = 123871;
	const luckyCandidate2 = 124871;

	console.log(
		`Sum of digits for ${numberForSum} = ${sumDigits(numberForSum)}`,
	);

	console.log(
		`${luckyCandidate1} is ${luckyNumber(luckyCandidate1) ? "lucky" : "not lucky"}`,
	);

	console.log(
		`${luckyCandidate2} is ${luckyNumber(luckyCandidate2) ? "lucky" : "not lucky"}`,
	);
}

main();
