function swimInWater(grid) {
    const n = grid.length;

    let left = Math.max(grid[0][0], grid[n-1][n-1]);
    let right = Math.max(...grid.flat());

    const directions = [
        [1,0], [-1,0],
        [0,1], [0,-1]
    ];

    function canReach(time) {
        const queue = [[0,0]];
        const visited = new Set(["0,0"]);
        let head = 0;

        while (head < queue.length) {
            const [r,c] = queue[head++];

            if (r === n-1 && c === n-1) {
                return true;
            }

            for (const [dr,dc] of directions) {
                const nr = r + dr;
                const nc = c + dc;
                const key = `${nr},${nc}`;

                if (
                    nr >= 0 && nc >= 0 &&
                    nr < n && nc < n &&
                    !visited.has(key) &&
                    grid[nr][nc] <= time
                ) {
                    visited.add(key);
                    queue.push([nr,nc]);
                }
            }
        }

        return false;
    }

    while (left < right) {
        const mid = Math.floor((left + right) / 2);

        if (canReach(mid)) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
}

console.log(swimInWater([
    [0,2],
    [1,3]
])); // 3