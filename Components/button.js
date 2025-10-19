import { TouchableOpacity, Text, StyleSheet } from "react-native";

// Functional Component with props
const Button = (props) => {
  const buttonStyle = {
    backgroundColor: props.text === "X" ? "#AA0002" : "#dddddd",
    padding: props.text === "X" ? 5 : 15,
    alignItems: "center",
    borderRadius: 30,
  };

  return (
    <TouchableOpacity
      style={[styles.base, buttonStyle]}
      onPress={props.onPress}
    >
      <Text style={styles.text}>{props.text}</Text>
    </TouchableOpacity>
  );
};

// Styles
const styles = StyleSheet.create({
  base: {
    alignItems: "center",
    borderRadius: 30,
  },
  text: {
    fontSize: 16,
    textTransform: "uppercase",
    fontWeight: "bold",
    color: "#fff",
  },
});

export default Button;
