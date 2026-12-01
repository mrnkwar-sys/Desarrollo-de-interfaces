import {Tabs} from "expo-router";
import {MaterialIcons} from "@expo/vector-icons";

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={{
                //Muestra una cabecera en cada vista
                headerShown: true,
                //Texto descriptivo que se muestra junto al icono
                tabBarShowLabel: false,
                //Define el color del icono y texto descriptivo cuando la pestaña está activa/seleccionada
                tabBarActiveTintColor: "#FFFFFF",
                //Color de fondo de las pestañas inactivas
                tabBarInactiveBackgroundColor: "#666666",
                tabBarStyle: {
                    backgroundColor: "#121212",
                    borderTopColor: "#222",
                    height: 60,
                }
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: "Home",
                    tabBarIcon: ({ color, size }) => (
                        //Especificamos el color como una string para que no haya conflicto de tipos
                        <MaterialIcons name="home" size={size} color={color as string} />
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: "Búsqueda",
                    tabBarIcon: ({ color, size }) => (
                        <MaterialIcons name="person" size={size} color={color as string} />
                    ),
                }}
            />
            <Tabs.Screen
                name="search"
                options={{
                    title: "Perfil",
                    tabBarIcon: ({ color, size }) => (
                        <MaterialIcons name="search" size={size} color={color as string} />
                    ),
                }}
            />
        </Tabs>
    );
}