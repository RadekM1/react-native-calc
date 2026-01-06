import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { Colors } from "../utils/colors";

export const Button = ({
  title,
  type,
  onPress,
}: {
  title: string;
  type: "top" | "right" | "number" | "clear";
  onPress: Function
}) => {

  let btnColor = ""
  if(type === "clear") btnColor = "#DE2F43"
  else if(type === "top") btnColor = "#2B2A2A"
  else if(type === "right") btnColor = "#D49022"
  else if(type === "number") btnColor = "#FFFFFF"

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: btnColor,
        },
      ]}
      onPress={onPress}
    >
      <Text
        style={{
          fontSize: 34,
          color: type == "number" ? Colors.black : Colors.white,
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};



const styles = StyleSheet.create({
  button: {
    flex: 1,           
    borderRadius: 40,
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
  },
});

