function isBipartite(graph) {
    const n = graph.length;
    const colors = new Array(n).fill(-1);

    for (let i = 0; i < n; i++) {
        if (colors[i] !== -1) continue;

        const queue = [i];
        let head = 0;

        colors[i] = 0;

        while (head < queue.length) {
            const node = queue[head++];

            for (const neighbor of graph[node]) {
                if (colors[neighbor] === -1) {
                    colors[neighbor] = 1 - colors[node];
                    queue.push(neighbor);
                } else if (
                    colors[neighbor] === colors[node]
                ) {
                    return false;
                }
            }
        }
    }

    return true;
}

console.log(isBipartite([
    [1,3],
    [0,2],
    [1,3],
    [0,2]
])); // true

console.log(isBipartite([
    [1,2,3],
    [0,2],
    [0,1,3],
    [0,2]
])); // false