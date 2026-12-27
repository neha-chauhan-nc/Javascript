function pacificAtlantic(heights) {
    if (!heights.length || !heights[0].length) return [];

    const rows = heights.length;
    const cols = heights[0].length;

    const pacific = new Set();
    const atlantic = new Set();

    function dfs(r, c, visited) {
        const key = `${r},${c}`;

        if (visited.has(key)) return;

        visited.add(key);

        const directions = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1]
        ];

        for (const [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;

            if (
                nr >= 0 &&
                nc >= 0 &&
                nr < rows &&
                nc < cols &&
                heights[nr][nc] >= heights[r][c]
            ) {
                dfs(nr, nc, visited);
            }
        }
    }

    for (let r = 0; r < rows; r++) {
        dfs(r, 0, pacific);
        dfs(r, cols - 1, atlantic);
    }

    for (let c = 0; c < cols; c++) {
        dfs(0, c, pacific);
        dfs(rows - 1, c, atlantic);
    }

    const result = [];

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const key = `${r},${c}`;

            if (pacific.has(key) && atlantic.has(key)) {
                result.push([r, c]);
            }
        }
    }

    return result;
}

console.log(pacificAtlantic([
    [1,2,2],
    [3,2,3],
    [2,4,5]
]));