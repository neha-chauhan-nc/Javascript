function orangesRotting(grid) {
    const rows = grid.length;
    const cols = grid[0].length;

    const queue = [];
    let fresh = 0;
    let minutes = 0;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === 2) {
                queue.push([r, c]);
            }

            if (grid[r][c] === 1) {
                fresh++;
            }
        }
    }

    const directions = [
        [1,0], [-1,0],
        [0,1], [0,-1]
    ];

    let head = 0;

    while (head < queue.length && fresh > 0) {
        const size = queue.length - head;

        for (let i = 0; i < size; i++) {
            const [r, c] = queue[head++];

            for (let [dr, dc] of directions) {
                const nr = r + dr;
                const nc = c + dc;

                if (
                    nr >= 0 &&
                    nc >= 0 &&
                    nr < rows &&
                    nc < cols &&
                    grid[nr][nc] === 1
                ) {
                    grid[nr][nc] = 2;
                    fresh--;
                    queue.push([nr, nc]);
                }
            }
        }

        minutes++;
    }

    return fresh === 0 ? minutes : -1;
}

console.log(orangesRotting([
    [2,1,1],
    [1,1,0],
    [0,1,1]
])); // 4