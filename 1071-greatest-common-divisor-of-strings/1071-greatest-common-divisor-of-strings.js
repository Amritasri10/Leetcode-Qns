/**
 * @param {string} str1
 * @param {string} str2
 * @return {string}
 */
var gcdOfStrings = function(str1, str2) {
    let ans = "", l = "";
    let i = 0;
    const a = str1.length, b = str2.length;
    while (i < Math.min(a, b)) {
        if (str1[i] !== str2[i]) return "";
        ans += str1[i];
        const x = ans.length;
        if (a % x === 0 && b % x === 0) l = ans;
        i++;
    }
    let t = "", k = "";
    i = l.length;
    let e = Math.floor(a / i);
    while (e--) t += l;
    e = Math.floor(b / i);
    while (e--) k += l;
    if (t !== str1 || k !== str2) return "";
    return l;
};