import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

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
  else if(type === "top") btnColor = "#3E3737"
  else if(type === "right") btnColor = "#D49022"
  else if(type === "number") btnColor = "#1C1919"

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
          color: "#FFFFFF",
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

