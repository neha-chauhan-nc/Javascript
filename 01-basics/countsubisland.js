function countSubIslands(grid1, grid2) {
    const rows = grid2.length;
    const cols = grid2[0].length;

    function dfs(r, c) {
        if (
            r < 0 || c < 0 ||
            r >= rows || c >= cols ||
            grid2[r][c] === 0
        ) {
            return true;
        }

        grid2[r][c] = 0;

        let valid = grid1[r][c] === 1;

        const directions = [
            [1, 0], [-1, 0],
            [0, 1], [0, -1]
        ];

        for (const [dr, dc] of directions) {
            if (!dfs(r + dr, c + dc)) {
                valid = false;
            }
        }

        return valid;
    }

    let count = 0;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid2[r][c] === 1) {
                if (dfs(r, c)) {
                    count++;
                }
            }
        }
    }

    return count;
}

console.log(countSubIslands(
    [[1,1,1],[0,1,0],[1,1,1]],
    [[1,1,1],[0,1,0],[0,1,1]]
)); // 1