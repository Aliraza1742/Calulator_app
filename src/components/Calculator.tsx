import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  StatusBar,
} from "react-native";
import { calculate } from "../utils/calculate";
import { Operation } from "../types/Operation";

const screenWidth = Dimensions.get("window").width;
const screenHeight = Dimensions.get("window").height;

const Calculator: React.FC = () => {
  const [current, setCurrent] = useState<string>("0");
  const [previous, setPrevious] = useState<string | null>(null);
  const [operation, setOperation] = useState<Operation | null>(null);

  const handleNumberPress = (num: string) => {
    setCurrent(current === "0" ? num : current + num);
  };

  const handleClear = () => {
    setCurrent("0");
    setPrevious(null);
    setOperation(null);
  };

  const handleOperationPress = (op: Operation) => {
    if (op === "+/-") {
      setCurrent((parseFloat(current) * -1).toString());
      return;
    }
    // If there's already an operation and we're not starting fresh, calculate first
    if (operation && previous !== null && current !== "0") {
      const a = parseFloat(previous);
      const b = parseFloat(current);
      const result = calculate(a, b, operation);
      setPrevious(result.toString());
      setCurrent("0");
    } else {
      setPrevious(current);
      setCurrent("0");
    }
    
    setOperation(op);
  };

  const handleEquals = () => {
    if (operation && previous !== null) {
      const a = parseFloat(previous);
      const b = parseFloat(current);
      const result = calculate(a, b, operation);
      setCurrent(result.toString());
      setPrevious(null);
      setOperation(null);
    }
  };

  const getOperatorSymbol = (op: Operation) => {
    switch (op) {
      case '*': return '×';
      case '/': return '÷';
      case '-': return '−';
      case '+': return '+';
      case 'mod': return 'mod';
      default: return op;
    }
  };

  const renderButton = (
    label: string,
    onPress: () => void,
    buttonType: 'number' | 'operator' | 'function' | 'zero' = 'number'
  ) => {
    const isZero = buttonType === 'zero';
    
    return (
      <TouchableOpacity
        style={[
          styles.button,
          buttonType === 'operator' && styles.operatorButton,
          buttonType === 'function' && styles.functionButton,
          isZero && styles.zeroButton
        ]}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <Text style={[
          styles.buttonText,
          buttonType === 'operator' && styles.operatorButtonText,
          buttonType === 'function' && styles.functionButtonText
        ]}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  const formatDisplayText = (text: string) => {
    // Format large numbers with proper spacing
    if (text.length > 9) {
      return parseFloat(text).toExponential(3);
    }
    return text;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
      
      <View style={styles.display}>
        <Text 
          style={[styles.displayText, current.length > 6 && styles.smallerDisplayText]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {formatDisplayText(current)}
        </Text>
        
        {previous && operation && current !== "0" && (
          <Text style={styles.calculationText}>
            {previous} {getOperatorSymbol(operation)} {current}
          </Text>
        )}
      </View>

  
      <View style={styles.buttonContainer}>
        {/* First Row */}
        <View style={styles.row}>
          {renderButton("AC", handleClear, 'function')}
          {renderButton("±", () => handleOperationPress("+/-"), 'function')}
          {renderButton("mod", () => handleOperationPress("mod"), 'operator')}
          {renderButton("÷", () => handleOperationPress("/"), 'operator')}
        </View>

        {/* Second Row */}
        <View style={styles.row}>
          {renderButton("7", () => handleNumberPress("7"))}
          {renderButton("8", () => handleNumberPress("8"))}
          {renderButton("9", () => handleNumberPress("9"))}
          {renderButton("×", () => handleOperationPress("*"), 'operator')}
        </View>

        {/* Third Row */}
        <View style={styles.row}>
          {renderButton("4", () => handleNumberPress("4"))}
          {renderButton("5", () => handleNumberPress("5"))}
          {renderButton("6", () => handleNumberPress("6"))}
          {renderButton("−", () => handleOperationPress("-"), 'operator')}
        </View>

        {/* Fourth Row */}
        <View style={styles.row}>
          {renderButton("1", () => handleNumberPress("1"))}
          {renderButton("2", () => handleNumberPress("2"))}
          {renderButton("3", () => handleNumberPress("3"))}
          {renderButton("+", () => handleOperationPress("+"), 'operator')}
        </View>

        {/* Fifth Row */}
        <View style={styles.lastRow}>
          {renderButton("0", () => handleNumberPress("0"), 'zero')}
          {renderButton(".", () => handleNumberPress("."))}
          {renderButton("=", handleEquals, 'operator')}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Calculator;

const buttonSize = Math.min((screenWidth - 60) / 4, 80);
const buttonMargin = 8;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a1a",
  },
  display: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    paddingHorizontal: 24,
    paddingVertical: 32,
    minHeight: screenHeight * 0.35,
    backgroundColor: "#1a1a1aff",
  },
  previousText: {
    color: "#8a8a8a",
    fontSize: 24,
    marginBottom: 8,
    fontWeight: "300",
  },
  calculationText: {
    color: "#c0c0c0",
    fontSize: 18,
    marginTop: 8,
    fontWeight: "300",
  },
  displayText: {
    color: "#ffffff",
    fontSize: 72,
    fontWeight: "200",
    letterSpacing: -2,
  },
  smallerDisplayText: {
    fontSize: 48,
  },
  buttonContainer: {
    paddingHorizontal: 16,
    paddingBottom: 32,
    backgroundColor: "#1a1a1a",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: buttonMargin,
  },
  lastRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  button: {
    backgroundColor: "#2d2d2d",
    width: buttonSize,
    height: buttonSize,
    borderRadius: buttonSize / 2,
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#433b20ff",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  zeroButton: {
    width: buttonSize * 2 + buttonMargin,
    borderRadius: buttonSize / 2,
    paddingLeft: 20,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  operatorButton: {
    backgroundColor: "#ff9f0a",
  },
  functionButton: {
    backgroundColor: "#a6a6a6",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 32,
    fontWeight: "400",
  },
  operatorButtonText: {
    color: "#ffffff",
    fontWeight: "500",
  },
  functionButtonText: {
    color: "#000000",
    fontWeight: "500",
  },
});