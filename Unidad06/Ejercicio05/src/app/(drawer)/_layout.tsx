import { Ionicons } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";

export default function DrawerLayout() {
  return (
    <Drawer
      screenOptions={{
        headerShown: true,
        drawerActiveTintColor: "#ffffff",
        drawerActiveBackgroundColor: "#6750a4",
        drawerInactiveTintColor: "#333333",
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          title: "Inicio",
          drawerLabel: "Inicio",
          drawerIcon: ({ color, size }) => (
            <Ionicons
              name="home"
              size={size}
              color={typeof color === "number" ? "#333333" : color ?? "#333333"}
            />
          ),
        }}
      />
      <Drawer.Screen
        name="profile"
        options={{
          title: "Perfil",
          drawerLabel: "Perfil",
          drawerIcon: ({ color, size }) => (
            <Ionicons
              name="person"
              size={size}
              color={typeof color === "number" ? "#333333" : color ?? "#333333"}
            />
          ),
        }}
      />
      <Drawer.Screen
        name="settings"
        options={{
          title: "Ajustes",
          drawerLabel: "Ajustes",
          drawerIcon: ({ color, size }) => (
            <Ionicons
              name="settings"
              size={size}
              color={typeof color === "number" ? "#333333" : color ?? "#333333"}
            />
          ),
        }}
      />
    </Drawer>
  );
}
