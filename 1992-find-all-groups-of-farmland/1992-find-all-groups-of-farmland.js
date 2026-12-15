/**
 * @param {number[][]} land
 * @return {number[][]}
 */
var findFarmland = function(land) {
    const m = land.length, n = land[0].length;
    const ans = [];

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (land[i][j] === 0
                    || (i > 0 && land[i - 1][j] === 1)
                    || (j > 0 && land[i][j - 1] === 1)) {
                continue;
            }

            let r = i, c = j;
            while (r + 1 < m && land[r + 1][j] === 1) r++;
            while (c + 1 < n && land[i][c + 1] === 1) c++;

            ans.push([i, j, r, c]);
        }
    }

    return ans;
};