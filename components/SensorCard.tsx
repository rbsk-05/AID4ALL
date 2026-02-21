import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from "@expo/vector-icons";
import { Colors, Spacing, Shadow } from "../constants/theme";

export default function SensorCard({ sensor }: any) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.name}>{sensor.name}</Text>
        <Ionicons name="stats-chart-outline" size={18} color={Colors.light.tint} />
      </View>

      <View style={styles.content}>
        <View style={styles.row}>
          <Ionicons name="thermometer-outline" size={16} color="#EF4444" />
          <Text style={styles.label}>Temp:</Text>
          <Text style={styles.value}>{sensor.temperature}°C</Text>
        </View>

        <View style={styles.row}>
          <Ionicons name="water-outline" size={16} color="#0EA5E9" />
          <Text style={styles.label}>Humidity:</Text>
          <Text style={styles.value}>{sensor.humidity}%</Text>
        </View>
      </View>

      <Text style={styles.time}>
        Updated {sensor.updatedAt}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.light.card,
    borderRadius: 20,
    padding: Spacing.md,
    marginVertical: 8,
    ...Shadow.small,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  name: {
    fontWeight: '800',
    fontSize: 16,
    color: Colors.light.text,
  },
  content: {
    gap: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  label: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    fontWeight: '500',
  },
  value: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.light.text,
  },
  time: {
    color: Colors.light.textSecondary,
    fontSize: 11,
    marginTop: 10,
    fontStyle: 'italic',
  },
});
