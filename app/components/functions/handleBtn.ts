import { handleCalculation } from "./handleCalculation";

export const handleBtn = (
    action: string, 
    value: string | null,
    setDisplayValue: React.Dispatch<React.SetStateAction<string>>,
    setOperator: React.Dispatch<React.SetStateAction<string>>,
    setFirstValue: React.Dispatch<React.SetStateAction<string>>,
    displayValue: string, 
    operator: string, 
    firstValue: string,
    key: string
) => {
    if (action === "handleClear") {
      setDisplayValue("0");
      setOperator("");
      setFirstValue("");
    } 
    
    else if (action === "handleDelete") {
      if (displayValue.length === 1){
        setDisplayValue("0");
        return
      }
      setDisplayValue(displayValue.slice(0, -1));
    } 
    
    else if (action === "handleOperatorInput") {
      setOperator(value ?? "");
      setFirstValue(displayValue);
      setDisplayValue("");
    } 
    
    else if (action === "handleNumberInput") {

      if(key === "dot" && displayValue.includes(".")){
        return
      }

      if(displayValue === "0" && key === "dot"){
        setDisplayValue("0.")
        return
      }

      if (displayValue !== "0"){
        setDisplayValue(displayValue + (value ?? ""));
        return
      } 

      setDisplayValue(value ?? "0");
    } 
    
    else if (action === "handleCalculation") {
      handleCalculation(
        firstValue,
        displayValue,
        operator,
        setOperator,
        setFirstValue,
        setDisplayValue
      );
    }
  };