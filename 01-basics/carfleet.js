function carFleet(target, position, speed) {
    const cars = position.map((pos, i) => [
        pos,
        (target - pos) / speed[i]
    ]);

    cars.sort((a, b) => b[0] - a[0]);

    const stack = [];

    for (const [pos, time] of cars) {
        stack.push(time);

        if (
            stack.length >= 2 &&
            stack[stack.length - 1] <=
            stack[stack.length - 2]
        ) {
            stack.pop();
        }
    }

    return stack.length;
}

console.log(
    carFleet(
        12,
        [10,8,0,5,3],
        [2,4,1,1,3]
    )
); // 3