import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { LinearGradient } from 'expo-linear-gradient';
import * as Notifications from 'expo-notifications';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  StatusBar,
  Platform
} from 'react-native';
import { Colors, Spacing, Shadow } from "../../constants/theme";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

interface Reminder {
  id: string;
  title: string;
  body: string;
  time: string;
  date: string;
}

export default function ReminderScreen() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [showPicker, setShowPicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    Notifications.requestPermissionsAsync();
  }, []);

  async function scheduleAlarm(date: Date) {
    try {
      const validDate = date instanceof Date ? date : new Date(date);
      if (isNaN(validDate.getTime())) throw new Error('Invalid date');

      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: '💊 Medicine Reminder',
          body: 'It’s time to take your planned medication.',
          sound: true,
          vibrate: [500, 500, 500, 500],
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: validDate
        } as Notifications.NotificationTriggerInput,
      });

      const newReminder: Reminder = {
        id: notificationId,
        title: 'Medication Dose',
        body: 'Scheduled health routine',
        time: validDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        date: validDate.toLocaleDateString(),
      };
      setReminders((prev) => [...prev, newReminder]);
      Alert.alert('✅ Reminder Set', `Scheduled for ${newReminder.time}`);
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to set reminder. Please try again.');
    }
  }

  async function deleteReminder(id: string) {
    try {
      await Notifications.cancelScheduledNotificationAsync(id);
      setReminders((prev) => prev.filter((r) => r.id !== id));
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to remove reminder');
    }
  }

  const onTimeChange = (event: any, selected?: Date) => {
    setShowPicker(false);
    if (selected) {
      setSelectedDate(selected);
      scheduleAlarm(selected);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Medication</Text>
        <Text style={styles.headerSubtitle}>Manage your daily routines</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={styles.addCard}
          onPress={() => setShowPicker(true)}
          activeOpacity={0.7}
        >
          <View style={styles.addIconCircle}>
            <Ionicons name="add" size={32} color={Colors.light.white} />
          </View>
          <View>
            <Text style={styles.addTitle}>Add New Reminder</Text>
            <Text style={styles.addSubtitle}>Schedule medication dose</Text>
          </View>
        </TouchableOpacity>

        {showPicker && (
          <DateTimePicker
            value={selectedDate}
            mode="time"
            is24Hour={true}
            display="default"
            onChange={onTimeChange}
          />
        )}

        <Text style={styles.sectionTitle}>Active Reminders ({reminders.length})</Text>

        {reminders.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIconCircle}>
              <Ionicons name="notifications-off-outline" size={40} color={Colors.light.textSecondary} />
            </View>
            <Text style={styles.emptyText}>No active reminders</Text>
            <Text style={styles.emptySubtext}>Your scheduled medications will appear here.</Text>
          </View>
        ) : (
          reminders.map((r) => (
            <View key={r.id} style={styles.reminderCard}>
              <View style={styles.reminderInfo}>
                <View style={styles.timeLabel}>
                  <Ionicons name="time-outline" size={16} color={Colors.light.tint} />
                  <Text style={styles.timeText}>{r.time}</Text>
                </View>
                <Text style={styles.reminderTitle}>{r.title}</Text>
                <Text style={styles.reminderBody}>{r.body}</Text>
              </View>
              <TouchableOpacity
                onPress={() => deleteReminder(r.id)}
                style={styles.deleteBtn}
              >
                <Ionicons name="trash-outline" size={20} color={Colors.light.error} />
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 70 : 50,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.light.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.light.text,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginTop: 2,
    fontWeight: '500',
  },
  scrollContent: {
    padding: Spacing.lg,
    paddingBottom: 40,
  },
  addCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    padding: Spacing.md,
    borderRadius: 24,
    gap: 16,
    borderWidth: 1,
    borderColor: Colors.light.border,
    ...Shadow.small,
    marginBottom: Spacing.xl,
  },
  addIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: Colors.light.tint,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadow.small,
  },
  addTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.light.text,
  },
  addSubtitle: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.light.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: Spacing.md,
  },
  reminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    borderRadius: 20,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadow.small,
  },
  reminderInfo: {
    flex: 1,
  },
  timeLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.background,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
    gap: 4,
    marginBottom: 8,
  },
  timeText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.light.tint,
  },
  reminderTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.light.text,
  },
  reminderBody: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  deleteBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF1F2',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.light.card,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
    ...Shadow.small,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.light.text,
  },
  emptySubtext: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    textAlign: 'center',
    marginTop: 4,
    maxWidth: '70%',
  },
});
