function minimumEffortPath(heights) {
    const rows = heights.length;
    const cols = heights[0].length;

    const dist = Array.from(
        { length: rows },
        () => Array(cols).fill(Infinity)
    );

    dist[0][0] = 0;

    const queue = [[0,0,0]];

    const directions = [
        [1,0], [-1,0],
        [0,1], [0,-1]
    ];

    while (queue.length) {
        queue.sort((a,b) => a[0] - b[0]);

        const [effort,r,c] = queue.shift();

        if (effort > dist[r][c]) continue;

        if (r === rows-1 && c === cols-1) {
            return effort;
        }

        for (const [dr,dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;

            if (
                nr >= 0 && nc >= 0 &&
                nr < rows && nc < cols
            ) {
                const difference = Math.abs(
                    heights[r][c] - heights[nr][nc]
                );

                const newEffort = Math.max(
                    effort,
                    difference
                );

                if (newEffort < dist[nr][nc]) {
                    dist[nr][nc] = newEffort;
                    queue.push([newEffort,nr,nc]);
                }
            }
        }
    }

    return 0;
}

console.log(minimumEffortPath([
    [1,2,2],
    [3,8,2],
    [5,3,5]
])); // 2