const ALLOWED = /^[\d.\-\s]+$/;

function digitsOf(value) {
  return String(value ?? '').replace(/\D/g, '');
}

/**
 * Returns the two check digits (as a string) for a 9 digit CNH base.
 *
 * DENATRAN algorithm:
 *  - first digit: sum of the 9 digits times weights 9..1, modulo 11.
 *    A result of 10 or more becomes 0 and carries a discount of 2 into the
 *    second digit.
 *  - second digit: sum of the 9 digits times weights 1..9, modulo 11, minus
 *    the discount. A negative result gets 11 added, and 10 or more becomes 0.
 */
export function cnhCheckDigits(base9) {
  const b = String(base9);
  if (!/^\d{9}$/.test(b)) throw new TypeError('CNH base must have 9 digits');
  const nums = [...b].map(Number);

  let sum1 = 0;
  let sum2 = 0;
  for (let i = 0; i < 9; i++) {
    sum1 += nums[i] * (9 - i);
    sum2 += nums[i] * (i + 1);
  }

  let d1 = sum1 % 11;
  let discount = 0;
  if (d1 >= 10) {
    d1 = 0;
    discount = 2;
  }

  let d2 = (sum2 % 11) - discount;
  if (d2 < 0) d2 += 11;
  if (d2 >= 10) d2 = 0;

  return `${d1}${d2}`;
}

export function isValidCnh(value) {
  if (typeof value !== 'string' || !ALLOWED.test(value)) return false;
  const d = digitsOf(value);
  if (d.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(d)) return false;
  return cnhCheckDigits(d.slice(0, 9)) === d.slice(9);
}
