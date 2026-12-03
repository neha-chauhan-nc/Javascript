function largestNumber(nums) {
    nums.sort((a, b) => {
        return ('' + b + a) - ('' + a + b);
    });

    const result = nums.join('');

    return result[0] === '0' ? '0' : result;
}

console.log(largestNumber([3,30,34,5,9]));
// "9534330"