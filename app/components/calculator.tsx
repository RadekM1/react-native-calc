import React, { useState } from "react";
import { StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { btns } from "../data/btns";
import { Button } from "./button";
import { handleBtn } from "./functions/handleBtn";

export const Calculator = () => {
  const [firstValue, setFirstValue] = useState("");
  const [displayValue, setDisplayValue] = useState("0");
  const [operator, setOperator] = useState("");

  const { width } = useWindowDimensions();

  const PADDING = 10;
  const GAP = 12; 
  const btnSize = Math.floor((width - PADDING * 2 - GAP * 3) / 4);

  const styles = StyleSheet.create({
        container: { flex: 1, backgroundColor: "#000" },
        display: {
          flex: 1,
          backgroundColor: "#000000",
          paddingVertical: 20,
          paddingHorizontal: 20,
          alignItems: "flex-end",
          flexDirection: "row",
          justifyContent: "flex-end",
        },
        textDisplay: {
          color: "#FFFFFF",
          fontSize: 50,
          fontWeight: "300",
        },
        keypad: {
          flex: 2,
          backgroundColor: "#000000",
          flexDirection: "row",
          flexWrap: "wrap",
          padding: PADDING,

          justifyContent: "flex-start",
        },
        btnWrap: {
          width: btnSize,
          height: btnSize,
          marginRight: GAP,
          marginBottom: GAP,
        },
        btnWrapEnd: {
          marginRight: 0,
        },
      })

  return (
    <View style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.textDisplay}>{firstValue + operator}</Text>
        <Text style={styles.textDisplay}>{displayValue}</Text>
      </View>

      <View style={styles.keypad}>
        {[...btns]
          .sort((a, b) => a.position - b.position)
          .map((btn, i) => (
            <View
              key={i}
              style={[styles.btnWrap, (i + 1) % 4 === 0 && styles.btnWrapEnd]}
            >
              <Button
                title={btn.title}
                type={btn.type}
                onPress={() => handleBtn(
                  btn.action, 
                  btn.value, 
                  setDisplayValue,
                  setOperator,
                  setFirstValue,
                  displayValue,
                  operator,
                  firstValue,
                  btn.key
                )}
              />
            </View>
          ))}
      </View>
    </View>
  );
};
