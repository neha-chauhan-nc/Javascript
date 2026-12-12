function networkDelayTime(times, n, k) {
    const graph = {};

    for (let i = 1; i <= n; i++) {
        graph[i] = [];
    }

    for (const [u, v, w] of times) {
        graph[u].push([v, w]);
    }

    const dist = new Array(n + 1).fill(Infinity);
    dist[k] = 0;

    const queue = [[0, k]];

    while (queue.length) {
        queue.sort((a, b) => a[0] - b[0]);

        const [time, node] = queue.shift();

        if (time > dist[node]) continue;

        for (const [next, weight] of graph[node]) {
            const newTime = time + weight;

            if (newTime < dist[next]) {
                dist[next] = newTime;
                queue.push([newTime, next]);
            }
        }
    }

    let maxTime = 0;

    for (let i = 1; i <= n; i++) {
        if (dist[i] === Infinity) {
            return -1;
        }

        maxTime = Math.max(maxTime, dist[i]);
    }

    return maxTime;
}

console.log(
    networkDelayTime(
        [[2,1,1],[2,3,1],[3,4,1]],
        4,
        2
    )
); // 2