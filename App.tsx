import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { CalcScreen } from "./src/screens/CalcScreen";
import { CatalogScreen } from "./src/screens/CatalogScreen";
import { HealthAudioScreen } from "./src/screens/HealthAudioScreen";
import { HomeScreen } from "./src/screens/HomeScreen";
import { COLORS } from "./src/theme/theme";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarActiveTintColor: COLORS.primary,
            tabBarInactiveTintColor: COLORS.textMuted,
            tabBarLabelStyle: { fontSize: 11, fontWeight: "700" },
            tabBarStyle: {
              height: 64,
              paddingBottom: 8,
              paddingTop: 6,
              backgroundColor: COLORS.surface,
              borderTopColor: COLORS.border,
            },
            tabBarIcon: ({ color, size, focused }) => {
              let iconName: keyof typeof Ionicons.glyphMap = "home";
              if (route.name === "Inicio") iconName = focused ? "home" : "home-outline";
              else if (route.name === "Calculadora") iconName = focused ? "calculator" : "calculator-outline";
              else if (route.name === "Saude & Audio") iconName = focused ? "mic" : "mic-outline";
              else if (route.name === "Guia Vet") iconName = focused ? "medkit" : "medkit-outline";
              return <Ionicons name={iconName} size={size} color={color} />;
            },
          })}
        >
          <Tab.Screen name="Inicio" component={HomeScreen} />
          <Tab.Screen name="Calculadora" component={CalcScreen} />
          <Tab.Screen name="Saude & Audio" component={HealthAudioScreen} />
          <Tab.Screen name="Guia Vet" component={CatalogScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
