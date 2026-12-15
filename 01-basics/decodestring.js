function decodeString(s) {
    const stack = [];
    let currentString = "";
    let currentNum = 0;

    for (let char of s) {
        if (!isNaN(char)) {
            currentNum = currentNum * 10 + Number(char);
        } 
        else if (char === "[") {
            stack.push(currentString);
            stack.push(currentNum);

            currentString = "";
            currentNum = 0;
        } 
        else if (char === "]") {
            const num = stack.pop();
            const prevString = stack.pop();

            currentString =
                prevString +
                currentString.repeat(num);
        } 
        else {
            currentString += char;
        }
    }

    return currentString;
}

console.log(decodeString("3[a2[c]]"));
// accaccacc