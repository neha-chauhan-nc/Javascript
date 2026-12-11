function cloneGraph(node) {
    if (!node) return null;

    const map = new Map();

    function dfs(node) {
        if (map.has(node)) {
            return map.get(node);
        }

        const clone = {
            val: node.val,
            neighbors: []
        };

        map.set(node, clone);

        for (const neighbor of node.neighbors) {
            clone.neighbors.push(
                dfs(neighbor)
            );
        }

        return clone;
    }

    return dfs(node);
}