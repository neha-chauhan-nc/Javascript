function shortestPathBinaryMatrix(grid) {
    const n = grid.length;

    if (grid[0][0] === 1 ||
        grid[n - 1][n - 1] === 1) {
        return -1;
    }

    const directions = [
        [1,0], [-1,0],
        [0,1], [0,-1],
        [1,1], [1,-1],
        [-1,1], [-1,-1]
    ];

    const queue = [[0, 0, 1]];
    let head = 0;

    grid[0][0] = 1;

    while (head < queue.length) {
        const [r, c, distance] = queue[head++];

        if (r === n - 1 && c === n - 1) {
            return distance;
        }

        for (const [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;

            if (
                nr >= 0 && nc >= 0 &&
                nr < n && nc < n &&
                grid[nr][nc] === 0
            ) {
                grid[nr][nc] = 1;
                queue.push([nr, nc, distance + 1]);
            }
        }
    }

    return -1;
}

console.log(shortestPathBinaryMatrix([
    [0,1],
    [1,0]
])); // 2