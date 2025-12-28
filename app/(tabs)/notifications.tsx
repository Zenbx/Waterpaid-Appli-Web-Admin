import { AlertCircle, Bell, Zap } from 'lucide-react-native';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Notification } from '../types';

interface Props {
  notifications: Notification[];
}

export default function NotificationsScreen({ notifications }: Props) {
  return (
    <ScrollView style={styles.container}>
      {notifications.map((n) => (
        <View key={n.id} style={[styles.card, !n.read && styles.unread]}>
          <View style={[styles.icon, 
            n.type === 'warning' && styles.iconWarning,
            n.type === 'success' && styles.iconSuccess,
            n.type === 'info' && styles.iconInfo
          ]}>
            {n.type === 'warning' ? <AlertCircle color="#f97316" size={20} /> :
             n.type === 'success' ? <Zap color="#16a34a" size={20} /> :
             <Bell color="#2563eb" size={20} />}
          </View>
          <View style={styles.content}>
            <Text style={styles.message}>{n.message}</Text>
            <Text style={styles.time}>Il y a {n.time}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 12, flexDirection: 'row', gap: 12 },
  unread: { borderLeftWidth: 4, borderLeftColor: '#2563eb' },
  icon: { padding: 8, borderRadius: 12 },
  iconWarning: { backgroundColor: '#fff7ed' },
  iconSuccess: { backgroundColor: '#f0fdf4' },
  iconInfo: { backgroundColor: '#eff6ff' },
  content: { flex: 1 },
  message: { fontSize: 14, fontWeight: '500', color: '#1f2937', marginBottom: 4 },
  time: { fontSize: 12, color: '#6b7280' },
});