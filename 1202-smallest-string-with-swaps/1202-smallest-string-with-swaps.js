/**
 * @param {string} s
 * @param {number[][]} pairs
 * @return {string}
 */
var smallestStringWithSwaps = function(s, pairs) {
    const n = s.length;
    const parent = Array.from({ length: n }, (_, i) => i);

    const find = (x) => {
        if (parent[x] === x) return x;
        return (parent[x] = find(parent[x]));
    };

    const unite = (a, b) => {
        const ra = find(a);
        const rb = find(b);
        if (ra !== rb) parent[ra] = rb;
    };

    for (const [a, b] of pairs) {
        unite(a, b);
    }

    const groups = new Map();
    for (let i = 0; i < n; i++) {
        const root = find(i);
        if (!groups.has(root)) groups.set(root, []);
        groups.get(root).push(i);
    }

    const res = s.split("");
    for (const idxs of groups.values()) {
        const charCount = new Array(26).fill(0);
        for (const idx of idxs) {
            charCount[s.charCodeAt(idx) - 97]++;
        }
        idxs.sort((a, b) => a - b);
        let charIdx = 0;
        for (let c = 0; c < 26; c++) {
            const ch = String.fromCharCode(97 + c);
            while (charCount[c] > 0) {
                res[idxs[charIdx++]] = ch;
                charCount[c]--;
            }
        }
    }
    return res.join("");
};