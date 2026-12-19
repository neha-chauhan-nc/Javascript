function findCircleNum(isConnected) {
    const n = isConnected.length;
    const visited = new Set();
    let provinces = 0;

    function dfs(city) {
        visited.add(city);

        for (let i = 0; i < n; i++) {
            if (
                isConnected[city][i] === 1 &&
                !visited.has(i)
            ) {
                dfs(i);
            }
        }
    }

    for (let i = 0; i < n; i++) {
        if (!visited.has(i)) {
            dfs(i);
            provinces++;
        }
    }

    return provinces;
}

console.log(findCircleNum([
    [1,1,0],
    [1,1,0],
    [0,0,1]
])); // 2
