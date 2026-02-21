import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View, Platform, StatusBar, TouchableOpacity } from 'react-native';
import { Ionicons } from "@expo/vector-icons";
import { Colors, Spacing, Shadow } from "../../constants/theme";

export default function ProfileScreen() {
  const patient = {
    name: 'John Doe',
    age: 72,
    gender: 'Male',
    condition: 'Spinal Cord Injury',
    bloodType: 'O+',
    caregiver: 'Sarah Johnson',
    contact: '+91 98765 43210',
    address: '42, Green Meadows, Chennai, India',
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarWrapper}>
              <Image
                source={{
                  uri: 'https://static.vecteezy.com/system/resources/previews/048/413/021/non_2x/old-man-on-wheelchair-alone-against-transparent-background-free-png.png',
                }}
                style={styles.avatar}
                resizeMode="contain"
              />
            </View>
            <View style={styles.onlineBadge} />
          </View>
          <Text style={styles.name}>{patient.name}</Text>
          <Text style={styles.condition}>{patient.condition}</Text>
        </View>

        {/* Info Grid */}
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Age</Text>
            <Text style={styles.statValue}>{patient.age}</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Blood</Text>
            <Text style={styles.statValue}>{patient.bloodType}</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Gender</Text>
            <Text style={styles.statValue}>{patient.gender}</Text>
          </View>
        </View>

        {/* Details Card */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Medical Information</Text>
          <DetailRow icon="medical" label="Diagnosis" value={patient.condition} />
          <DetailRow icon="person" label="Primary Care" value={patient.caregiver} />

          <Text style={[styles.sectionTitle, { marginTop: Spacing.lg }]}>Contact Logistics</Text>
          <DetailRow icon="call" label="Emergency" value={patient.contact} />
          <DetailRow icon="location" label="Residence" value={patient.address} last />
        </View>

        <TouchableOpacity
          style={styles.editButton}
          activeOpacity={0.7}
        >
          <Ionicons name="create-outline" size={20} color={Colors.light.white} />
          <Text style={styles.editButtonText}>Update Records</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

function DetailRow({ icon, label, value, last }: any) {
  return (
    <View style={[styles.infoRow, last && { borderBottomWidth: 0 }]}>
      <View style={styles.infoIcon}>
        <Ionicons name={icon} size={20} color={Colors.light.tint} />
      </View>
      <View style={styles.infoContent}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  scroll: {
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    paddingTop: Platform.OS === 'ios' ? 80 : 60,
    backgroundColor: Colors.light.card,
    paddingBottom: Spacing.xl,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    ...Shadow.medium,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: Spacing.md,
  },
  avatarWrapper: {
    backgroundColor: Colors.light.background,
    padding: 8,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  avatar: {
    width: 100,
    height: 100,
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.light.success,
    borderWidth: 3,
    borderColor: Colors.light.card,
  },
  name: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.light.text,
  },
  condition: {
    fontSize: 14,
    color: Colors.light.tint,
    fontWeight: '600',
    marginTop: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.light.card,
    marginHorizontal: Spacing.lg,
    marginTop: -Spacing.lg,
    borderRadius: 20,
    padding: Spacing.md,
    ...Shadow.small,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: '60%',
    backgroundColor: Colors.light.border,
    alignSelf: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    fontWeight: '500',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.light.text,
    marginTop: 2,
  },
  card: {
    backgroundColor: Colors.light.card,
    margin: Spacing.lg,
    borderRadius: 24,
    padding: Spacing.lg,
    ...Shadow.small,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.light.textSecondary,
    marginBottom: Spacing.md,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  infoRow: {
    flexDirection: 'row',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.background,
  },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: Colors.light.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  infoContent: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginBottom: 2,
  },
  value: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.light.text,
    lineHeight: 20,
  },
  editButton: {
    flexDirection: 'row',
    backgroundColor: Colors.light.tint,
    marginHorizontal: Spacing.lg,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...Shadow.medium,
  },
  editButtonText: {
    color: Colors.light.white,
    fontWeight: '700',
    fontSize: 16,
  },
});
