import { useEffect, useRef, useState } from "react";

enum Operation {
  add = "+",
  subtract = "-",
  multiply = "x",
  divide = "÷",
}

export const useCalculator = () => {
  const [formula, setFormula] = useState("0");
  const [number, setNumber] = useState("0");
  const [previosNumber, setPreviosNumber] = useState("0");

  const lastOperation = useRef<Operation | undefined>(undefined);

  useEffect(() => {
    if (lastOperation.current) {
      const firstFormulaPart = formula.split(" ")[0];
      setFormula(`${firstFormulaPart} ${lastOperation.current} ${number}`);
    } else {
      setFormula(number);
    }
  }, [number]);

  useEffect(() => {
    const subResult = calculateSubResult();
    setPreviosNumber(`${subResult}`);
  }, [formula]);

  const setLastNumber = () => {
    calculateResult();

    if (number.endsWith(".")) {
      setPreviosNumber(number.slice(0, -1));
    }

    setPreviosNumber(number);
    setNumber("0");
  };

  const divideOperation = () => {
    setLastNumber();
    lastOperation.current = Operation.divide;
  };

  const multiplyOperation = () => {
    setLastNumber();
    lastOperation.current = Operation.multiply;
  };
  const addOperation = () => {
    setLastNumber();
    lastOperation.current = Operation.add;
  };
  const subtractOperation = () => {
    setLastNumber();
    lastOperation.current = Operation.subtract;
  };

  const calculateSubResult = () => {
    const [firstValue, operation, secondValue] = formula.split(" ");
    const num1 = Number(firstValue);
    const num2 = Number(secondValue);

    if (isNaN(num2)) return num1;

    switch (operation) {
      case Operation.add:
        return num1 + num2;
      case Operation.subtract:
        return num1 - num2;
      case Operation.multiply:
        return num1 * num2;
      case Operation.divide:
        return num1 / num2;
      default:
        throw new Error(`Operation ${operation} not implemented`);
    }
  };

  const calculateResult = () => {
    const result = calculateSubResult();
    setFormula(`${result}`);

    lastOperation.current = undefined;
    setPreviosNumber("0");
  };

  const buildNumber = (numberString: string) => {
    // Verificar si ya existe un punto decimal
    if (number.includes(".") && numberString === ".") return;

    if (number.startsWith("0") || number.startsWith("-0")) {
      if (numberString === ".") {
        return setNumber(number + numberString);
      }

      // Evaluar si es otro cero, y hay un punto
      if (numberString === "0" && number.includes(".")) {
        return setNumber(number + numberString);
      }

      // Evaluar si es diferente de cero y no hay un punto
      if (numberString !== "0" && !number.includes(".")) {
        return setNumber(numberString);
      }

      // Evitar 0000.0
      if (numberString === "0" && !number.includes(".")) {
        return;
      }
    }
    setNumber(number + numberString);
  };

  const clean = () => {
    setNumber("0");
    setPreviosNumber("0");
    setFormula("0");

    lastOperation.current = undefined;
  };

  const toggleSign = () => {
    if (number.includes("-")) {
      setNumber(number.replace("-", ""));
    } else {
      setNumber("-" + number);
    }
  };

  const deleteLastCharacter = () => {
    if (number.includes("-") && number.length === 2) {
      return setNumber("0");
    } else if (number.length === 1) {
      return setNumber("0");
    }
    setNumber(number.slice(0, -1));
  };

  return {
    // Properties
    formula,
    number,
    previosNumber,

    // Methods
    buildNumber,
    clean,
    toggleSign,
    deleteLastCharacter,
    divideOperation,
    multiplyOperation,
    addOperation,
    subtractOperation,
    calculateSubResult,
    calculateResult,
  };
};
