import { Ionicons } from "@expo/vector-icons";
import axios from "axios";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  StatusBar,
  Platform
} from "react-native";
import { Colors, Spacing, Shadow } from "../../constants/theme";

const API_BASE = "http://10.157.167.217:5000"; // replace with your system's IP

export default function DashboardScreen() {
  const [customMessage, setCustomMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [data, setData] = useState({
    temperature: null,
    humidity: null,
    fall_detected: null,
  });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const sendAction = async (actionType: string) => {
    setSending(true);
    setFeedback(null);
    try {
      const res = await axios.post(`${API_BASE}/action`, { action: actionType });
      if (res.data?.success) {
        setFeedback({ type: "success", text: "Action sent successfully" });
      } else {
        setFeedback({ type: "error", text: "Request failed" });
      }
    } catch {
      setFeedback({ type: "error", text: "Connection error" });
    } finally {
      setSending(false);
      setTimeout(() => setFeedback(null), 3000);
    }
  };

  const sendCustomMessage = async () => {
    if (!customMessage.trim() || sending) return;
    setSending(true);
    setFeedback(null);
    try {
      const res = await axios.post(`${API_BASE}/custom-message`, { message: customMessage });
      if (res.data?.success) {
        setFeedback({ type: "success", text: "Message sent!" });
        setCustomMessage("");
      } else {
        setFeedback({ type: "error", text: "Message failed" });
      }
    } catch {
      setFeedback({ type: "error", text: "Connection error" });
    } finally {
      setSending(false);
      setTimeout(() => setFeedback(null), 3000);
    }
  };

  const fetchSensorData = async () => {
    try {
      const res = await axios.get(`${API_BASE}/data`);
      setData(res.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSensorData();
    const interval = setInterval(fetchSensorData, 5000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={Colors.light.tint} />
        <Text style={styles.loaderText}>Monitoring Vitals...</Text>
      </View>
    );
  }

  const isFall = data?.fall_detected === "YES";

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.headerContainer}>
        <Text style={styles.headerSubtitle}>Real-time Monitoring</Text>
        <Text style={styles.headerTitle}>Patient Dashboard</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {/* Temperature Card */}
          <View style={styles.metricCard}>
            <View style={[styles.iconCircle, { backgroundColor: '#FEE2E2' }]}>
              <Ionicons name="thermometer-outline" size={24} color="#EF4444" />
            </View>
            <Text style={styles.metricValue}>{data?.temperature ?? "--"}°C</Text>
            <Text style={styles.metricLabel}>Body Temp</Text>
          </View>

          {/* Humidity Card */}
          <View style={styles.metricCard}>
            <View style={[styles.iconCircle, { backgroundColor: '#E0F2FE' }]}>
              <Ionicons name="water-outline" size={24} color="#0EA5E9" />
            </View>
            <Text style={styles.metricValue}>{data?.humidity ?? "--"}%</Text>
            <Text style={styles.metricLabel}>Humidity</Text>
          </View>
        </View>

        {/* Fall Status Card */}
        <View style={[styles.statusCard, isFall && styles.statusCardAlert]}>
          <View style={styles.statusHeader}>
            <Ionicons
              name={isFall ? "warning-outline" : "shield-checkmark-outline"}
              size={28}
              color={isFall ? Colors.light.error : Colors.light.success}
            />
            <Text style={[styles.statusTitle, isFall && styles.statusTitleAlert]}>
              {isFall ? "FALL DETECTED" : "Safe Environment"}
            </Text>
          </View>
          <Text style={styles.statusDescription}>
            {isFall ? "Immediate attention required!" : "Monitoring fall sensors active."}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Quick Responses</Text>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => sendAction("I am on my way")}
            disabled={sending}
          >
            <Ionicons name="walk-outline" size={20} color={Colors.light.white} />
            <Text style={styles.actionButtonText}>On my way</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: Colors.light.success }]}
            onPress={() => sendAction("Help is arranged")}
            disabled={sending}
          >
            <Ionicons name="people-outline" size={20} color={Colors.light.white} />
            <Text style={styles.actionButtonText}>Help Arranged</Text>
          </TouchableOpacity>
        </View>

        {feedback && (
          <View style={[styles.toast, feedback.type === 'error' && styles.toastError]}>
            <Text style={styles.toastText}>{feedback.text}</Text>
          </View>
        )}

        <View style={styles.messageSection}>
          <Text style={styles.sectionTitle}>Custom Message</Text>
          <View style={styles.inputContainer}>
            <TextInput
              value={customMessage}
              onChangeText={setCustomMessage}
              placeholder="Type message to patient..."
              placeholderTextColor={Colors.light.textSecondary}
              style={styles.textInput}
            />
            <TouchableOpacity
              style={[
                styles.sendButton,
                (!customMessage.trim() || sending) && { opacity: 0.5 }
              ]}
              onPress={sendCustomMessage}
              disabled={!customMessage.trim() || sending}
            >
              <Ionicons name="send" size={18} color={Colors.light.white} />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push("/chatscreen")}
      >
        <Ionicons name="chatbubbles" size={28} color={Colors.light.white} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
  },
  headerContainer: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  headerSubtitle: {
    color: Colors.light.textSecondary,
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.light.text,
    marginTop: Spacing.xs,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 100,
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  metricCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 24,
    padding: Spacing.lg,
    width: '48%',
    ...Shadow.medium,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.light.text,
  },
  metricLabel: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginTop: 4,
    fontWeight: '500',
  },
  statusCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 24,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
    ...Shadow.medium,
    borderLeftWidth: 6,
    borderLeftColor: Colors.light.success,
  },
  statusCardAlert: {
    backgroundColor: '#FFF1F2',
    borderLeftColor: Colors.light.error,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.light.success,
    marginLeft: Spacing.sm,
  },
  statusTitleAlert: {
    color: Colors.light.error,
  },
  statusDescription: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: Spacing.md,
  },
  actionRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: Colors.light.tint,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...Shadow.small,
  },
  actionButtonText: {
    color: Colors.light.white,
    fontWeight: '700',
    fontSize: 14,
  },
  messageSection: {
    marginTop: Spacing.sm,
  },
  inputContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 8,
    alignItems: 'center',
    ...Shadow.small,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  textInput: {
    flex: 1,
    paddingHorizontal: 12,
    fontSize: 15,
    color: Colors.light.text,
  },
  sendButton: {
    backgroundColor: Colors.light.tint,
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.light.background,
  },
  loaderText: {
    marginTop: Spacing.md,
    fontSize: 16,
    color: Colors.light.tint,
    fontWeight: '600',
  },
  toast: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: Colors.light.success,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    ...Shadow.medium,
  },
  toastError: {
    backgroundColor: Colors.light.error,
  },
  toastText: {
    color: Colors.light.white,
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    backgroundColor: Colors.light.tint,
    width: 64,
    height: 64,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadow.medium,
    shadowOpacity: 0.3,
  }
});
