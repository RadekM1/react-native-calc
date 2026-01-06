export const handleCalculation = (
    firstValue: string,
    displayValue: string,
    operator: string,
    setOperator: (value: React.SetStateAction<string>) => void,
    setFirstValue: (value: React.SetStateAction<string>) => void,
    setDisplayValue: (value: React.SetStateAction<string>) => void
) => {
    const num1 = parseFloat(firstValue);
    const num2 = parseFloat(displayValue);

    if (operator === "+") {
      setDisplayValue((num1 + num2).toString());
    } else if (operator === "-") {
      setDisplayValue((num1 - num2).toString());
    } else if (operator === "*") {
      setDisplayValue((num1 * num2).toString());
    } else if (operator === "/") {
      setDisplayValue((num1 / num2).toString());
    } else if (operator === "%") {
      setDisplayValue((num1 % num2).toString());
    }

    setOperator("");
    setFirstValue("");
  };