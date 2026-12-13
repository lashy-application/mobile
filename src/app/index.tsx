import { StyleSheet, View } from "react-native";
//
import { Button, Text } from "../components";
import { colors } from "../constants";

export default function HomeScreen() {
  const handleOnButtonPress = () => {
    console.log("pressed");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title} text="Lashy" />
      <Text style={styles.subtitle} text="Запис на брови та вії" />
      <Button text="Press me" onPress={handleOnButtonPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.canvas,
  },
  title: {
    fontSize: 48,
    fontWeight: "600",
    color: colors.primary,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    color: colors.text,
  },
});
