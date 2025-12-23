function repeatStringNumTimes(str, num) {
  // 1. Return an empty string if num is not positive
  if (num <= 0) {
    return '';
  }

  // 2. Initialize a variable to hold the final result
  let repeatedString = '';

  // 3. Loop 'num' times
  for (let i = 0; i < num; i++) {
    // 4. Add the string to the result in each step
    repeatedString += str;
  }

  // 5. Return the full repeated string after the loop is done
  return repeatedString;
}

console.log(repeatStringNumTimes('now', 4)); // Output: "nownownownow"
