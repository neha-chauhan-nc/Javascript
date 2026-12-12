function alienOrder(words) {
    const graph = {};
    const indegree = {};

    for (const word of words) {
        for (const char of word) {
            graph[char] = graph[char] || [];
            indegree[char] = indegree[char] || 0;
        }
    }

    for (let i = 0; i < words.length - 1; i++) {
        let w1 = words[i];
        let w2 = words[i + 1];

        for (let j = 0; j < Math.min(w1.length, w2.length); j++) {
            if (w1[j] !== w2[j]) {
                graph[w1[j]].push(w2[j]);
                indegree[w2[j]]++;
                break;
            }
        }
    }

    const queue = [];

    for (const char in indegree) {
        if (indegree[char] === 0) {
            queue.push(char);
        }
    }

    let result = "";

    while (queue.length) {
        const char = queue.shift();
        result += char;

        for (const next of graph[char]) {
            indegree[next]--;

            if (indegree[next] === 0) {
                queue.push(next);
            }
        }
    }

    return result.length === Object.keys(indegree).length
        ? result
        : "";
}