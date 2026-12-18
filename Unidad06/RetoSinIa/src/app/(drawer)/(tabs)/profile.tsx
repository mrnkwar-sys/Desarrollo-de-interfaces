import { Image, StyleSheet, Text, View } from "react-native";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../../../assets/images/pudding.png")}
        style={styles.avatar}
      />

      <Text style={styles.name}>Sofia Rivas</Text>
      <Text style={styles.email}>sofia.rivas@example.com</Text>
      <Text style={styles.welcome}>Bienvenido a tu perfil</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
    padding: 24,
  },
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: "700",
    color: "#262626",
  },
  email: {
    fontSize: 16,
    color: "#666666",
    marginTop: 6,
  },
  welcome: {
    fontSize: 17,
    color: "#dd6f93",
    marginTop: 20,
  },
});
