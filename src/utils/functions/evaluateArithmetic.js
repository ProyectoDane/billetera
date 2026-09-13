export function evaluateArithmetic(tokens) {
  const withoutMultiplyDivide = [tokens[0]];
  for (let i = 1; i < tokens.length; i += 2) {
    const operator = tokens[i];
    const operand = tokens[i + 1];
    if (operator === '*' || operator === '/') {
      const previous = withoutMultiplyDivide.pop();
      withoutMultiplyDivide.push(operator === '*' ? previous * operand : previous / operand);
    } else {
      withoutMultiplyDivide.push(operator, operand);
    }
  }

  let result = withoutMultiplyDivide[0];
  for (let i = 1; i < withoutMultiplyDivide.length; i += 2) {
    const operator = withoutMultiplyDivide[i];
    const operand = withoutMultiplyDivide[i + 1];
    result = operator === '+' ? result + operand : result - operand;
  }
  return result;
}
