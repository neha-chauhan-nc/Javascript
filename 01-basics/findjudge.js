function findJudge(n, trust) {
    const score = new Array(n + 1).fill(0);

    for (let [a, b] of trust) {
        score[a]--;
        score[b]++;
    }

    for (let i = 1; i <= n; i++) {
        if (score[i] === n - 1) {
            return i;
        }
    }

    return -1;
}

console.log(findJudge(3, [[1,3], [2,3]]));
// 3

console.log(findJudge(2, [[1,2]]));
// 2

console.log(findJudge(3, [[1,3], [2,3], [3,1]]));
// -1