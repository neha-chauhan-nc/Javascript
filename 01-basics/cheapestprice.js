function findCheapestPrice(n, flights, src, dst, k) {
    let prices = new Array(n).fill(Infinity);
    prices[src] = 0;

    for (let i = 0; i <= k; i++) {
        const temp = [...prices];

        for (const [from, to, price] of flights) {
            if (prices[from] !== Infinity) {
                temp[to] = Math.min(
                    temp[to],
                    prices[from] + price
                );
            }
        }

        prices = temp;
    }

    return prices[dst] === Infinity
        ? -1
        : prices[dst];
}

console.log(findCheapestPrice(
    4,
    [[0,1,100],[1,2,100],[2,3,100],[0,2,500]],
    0,
    3,
    1
)); // 600