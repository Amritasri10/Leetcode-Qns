/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var nthUglyNumber = function(...numbers) {
    const [n, a, b, c] = numbers.map(BigInt);  // lcms reach 10^18, too much for a Number
    const gcd = (x, y) => (y ? gcd(y, x % y) : x);
    const lcm = (x, y) => x / gcd(x, y) * y;
    const ab = lcm(a, b), ac = lcm(a, c), bc = lcm(b, c), abc = lcm(ab, c);
    const count = x => x / a + x / b + x / c - x / ab - x / bc - x / ac + x / abc;  // ugly numbers up to x
    const min = (...values) => values.reduce((x, y) => (x < y ? x : y));
    const max = (...values) => values.reduce((x, y) => (x > y ? x : y));

    let x = n * abc / count(abc);  // every abc numbers hold count(abc) ugly ones, evenly enough
    x = max(x / a * a, x / b * b, x / c * c);  // the last ugly number up to x
    let have = count(x);
    while (have < n) {  // too few: step to the next ugly number
        x = min(x - x % a + a, x - x % b + b, x - x % c + c);
        have++;
    }
    while (have > n) {  // too many: step back to the previous one
        x--;
        x = max(x / a * a, x / b * b, x / c * c);
        have--;
    }
    return Number(x);
};