function analyzeNumbers(numbers) {
  let result = {
    even: 0,
    odd: 0,
    total: numbers.length,
  };

  let numbersAlreadyChecked = [];

  for (let number of numbers) {
    if (!Number.isInteger(number)) {
      throw new Error("The array must contain only integers");
    }

    if (numbersAlreadyChecked.includes(number)) {
      continue;
    }

    numbersAlreadyChecked.push(number);

    if (number % 2 === 0) {
      result.even++;
    } else {
      result.odd++;
    }
  }

  return result;
}

const numbersArray = [6, 3, 3, 4, 13, 6, 7, 18, 7, 11];

console.log(analyzeNumbers(numbersArray));
