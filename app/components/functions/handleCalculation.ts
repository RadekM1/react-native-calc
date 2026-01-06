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
    let result;

    switch (operator) {
      case "+" : result = num1 + num2;break;
      case "-" : result = num1 - num2;break;
      case "*" : result = num1 * num2;break;
      case "÷" : result = num1 / num2;break;
      case "%" : result = num1 / num2;break;
      default: break;
    }

    setDisplayValue(result?.toString() ?? "")
    setOperator("");
    setFirstValue("");
  };