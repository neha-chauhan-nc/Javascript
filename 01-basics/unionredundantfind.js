function findRedundantConnection(edges) {
    const parent = {};

    function find(x) {
        if (parent[x] === undefined) {
            parent[x] = x;
        }

        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }

        return parent[x];
    }

    function union(a, b) {
        const rootA = find(a);
        const rootB = find(b);

        if (rootA === rootB) {
            return false;
        }

        parent[rootA] = rootB;
        return true;
    }

    for (let [u, v] of edges) {
        if (!union(u, v)) {
            return [u, v];
        }
    }

    return [];
}

console.log(
    findRedundantConnection([[1,2], [1,3], [2,3]])
);
// [2,3]