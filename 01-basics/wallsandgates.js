function wallsAndGates(rooms) {
    if (!rooms.length || !rooms[0].length) return rooms;

    const rows = rooms.length;
    const cols = rooms[0].length;
    const INF = 2147483647;

    const queue = [];

    // Find all gates
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (rooms[r][c] === 0) {
                queue.push([r, c]);
            }
        }
    }

    const directions = [
        [1, 0], [-1, 0],
        [0, 1], [0, -1]
    ];

    let head = 0;

    while (head < queue.length) {
        const [r, c] = queue[head++];

        for (const [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;

            if (
                nr >= 0 && nc >= 0 &&
                nr < rows && nc < cols &&
                rooms[nr][nc] === INF
            ) {
                rooms[nr][nc] = rooms[r][c] + 1;
                queue.push([nr, nc]);
            }
        }
    }

    return rooms;
}

const INF = 2147483647;

console.log(wallsAndGates([
    [INF, -1, 0, INF],
    [INF, INF, INF, -1],
    [INF, -1, INF, -1],
    [0, -1, INF, INF]
]));