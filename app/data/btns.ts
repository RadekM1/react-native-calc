export type Btn = {
  key: string;
  title: string;
  type: "top" | "number" | "right" | "clear";
  action: string;
  value: string | null;
  position: number;
};

export const btns: Btn[] = [
  { key: "clear", title: "AC", type: "clear", action: "handleClear", value: null, position: 1 },
  { key: "del", title: "⌫", type: "top", action: "handleDelete", value: null, position: 2 },
  { key: "mod", title: "%", type: "top", action: "handleOperatorInput", value: "%", position: 3 },

  
  { key: "div", title: "÷", type: "right", action: "handleOperatorInput", value: "/", position: 4 },

  { key: "7", title: "7", type: "number", action: "handleNumberInput", value: "7", position: 5 },
  { key: "8", title: "8", type: "number", action: "handleNumberInput", value: "8", position: 6 },
  { key: "9", title: "9", type: "number", action: "handleNumberInput", value: "9", position: 7 },
  { key: "mul", title: "x", type: "right", action: "handleOperatorInput", value: "*", position: 8 },

  { key: "6", title: "6", type: "number", action: "handleNumberInput", value: "6", position: 9 },
  { key: "5", title: "5", type: "number", action: "handleNumberInput", value: "5", position: 10 },
  { key: "4", title: "4", type: "number", action: "handleNumberInput", value: "4", position: 11 },
  { key: "sub", title: "-", type: "right", action: "handleOperatorInput", value: "-", position: 12 },

  { key: "1", title: "1", type: "number", action: "handleNumberInput", value: "1", position: 13 },
  { key: "2", title: "2", type: "number", action: "handleNumberInput", value: "2", position: 14 },
  { key: "3", title: "3", type: "number", action: "handleNumberInput", value: "3", position: 15 },
  { key: "add", title: "+", type: "right", action: "handleOperatorInput", value: "+", position: 16 },

  { key: "0", title: "0", type: "number", action: "handleNumberInput", value: "0", position: 17 },
  { key: "00", title: "00", type: "number", action: "handleNumberInput", value: "00", position: 18 },
  { key: "dot", title: ".", type: "number", action: "handleNumberInput", value: ".", position: 19 },
  { key: "eq", title: "=", type: "right", action: "handleCalculation", value: null, position: 20 },
];
