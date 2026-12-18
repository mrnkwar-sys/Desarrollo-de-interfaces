import { useState } from "react";
import { Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { router } from "expo-router";

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [aboutTechStore, setAboutTechStore] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Configuración</Text>

      <View style={styles.options}>
        <View style={styles.optionRow}>
          <Text style={styles.optionText}>Notificaciones</Text>
          <Switch value={notifications} onValueChange={setNotifications} />
        </View>

        <View style={styles.optionRow}>
          <Text style={styles.optionText}>Modo oscuro</Text>
          <Switch value={darkMode} onValueChange={setDarkMode} />
        </View>

        <View style={styles.optionRow}>
          <Text style={styles.optionText}>Acerca de TechStore</Text>
          <Switch value={aboutTechStore} onValueChange={setAboutTechStore} />
        </View>
      </View>

      <Pressable
        style={styles.button}
        onPress={() => router.replace("/(drawer)/(tabs)")}
      >
        <Text style={styles.buttonText}>Volver a Inicio</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingHorizontal: 24,
    paddingTop: 28,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#262626",
    marginBottom: 20,
  },
  options: {
    backgroundColor: "#f7f7f7",
    borderRadius: 12,
  },
  optionRow: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  optionText: {
    fontSize: 16,
    color: "#333333",
  },
  button: {
    backgroundColor: "#dd6f93",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 24,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
});
