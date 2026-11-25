
import { StyleSheet, Text, View } from "react-native";

export default function EmergencyDiesel() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Emergency Diesel Delivery
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
});
