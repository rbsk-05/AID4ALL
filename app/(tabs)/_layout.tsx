import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { StyleSheet, View, Platform } from "react-native";
import { Provider as PaperProvider } from "react-native-paper";
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Shadow, Spacing } from "../../constants/theme";

export default function Layout() {
  const insets = useSafeAreaInsets();

  return (
    <PaperProvider>
      <StatusBar style="dark" />
      <View style={styles.container}>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: Colors.light.card,
              borderTopWidth: 1,
              borderTopColor: Colors.light.border,
              height: 60 + (Platform.OS === 'ios' ? insets.bottom : 10),
              paddingBottom: Platform.OS === 'ios' ? insets.bottom : 10,
              paddingTop: 8,
              ...Shadow.medium,
              elevation: 8,
            },
            tabBarActiveTintColor: Colors.light.tint,
            tabBarInactiveTintColor: Colors.light.textSecondary,
            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: '600',
              marginBottom: 4,
            },
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: "Dashboard",
              tabBarIcon: ({ color, focused }) => (
                <Ionicons
                  name={focused ? "speedometer" : "speedometer-outline"}
                  size={24}
                  color={color}
                />
              ),
            }}
          />

          <Tabs.Screen
            name="reminders"
            options={{
              title: "Reminders",
              tabBarIcon: ({ color, focused }) => (
                <Ionicons
                  name={focused ? "notifications" : "notifications-outline"}
                  size={24}
                  color={color}
                />
              ),
            }}
          />

          <Tabs.Screen
            name="profile"
            options={{
              title: "Profile",
              tabBarIcon: ({ color, focused }) => (
                <Ionicons
                  name={focused ? "person" : "person-outline"}
                  size={24}
                  color={color}
                />
              ),
            }}
          />
        </Tabs>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
});
