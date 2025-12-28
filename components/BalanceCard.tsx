import { CreditCard } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Props {
  balance: number;
  status: 'active' | 'blocked';
  daysUntilEmpty: number;
  balancePercent: number;
  onRecharge: () => void;
}

export default function BalanceCard({ balance, status, daysUntilEmpty, balancePercent, onRecharge }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.label}>Solde disponible</Text>
          <Text style={styles.amount}>{balance.toLocaleString()} FCFA</Text>
        </View>
        <View style={[styles.badge, status === 'active' ? styles.active : styles.blocked]}>
          <Text style={styles.badgeText}>{status === 'active' ? '● Actif' : '● Bloqué'}</Text>
        </View>
      </View>

      <View style={styles.autonomy}>
        <View style={styles.autonomyRow}>
          <Text style={styles.autonomyLabel}>Autonomie estimée</Text>
          <Text style={styles.autonomyValue}>{daysUntilEmpty} jours</Text>
        </View>
        <View style={styles.progress}>
          <View style={[styles.progressFill, { width: `${balancePercent}%` }]} />
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={onRecharge}>
        <CreditCard color="#2563eb" size={20} />
        <Text style={styles.buttonText}>Recharger maintenant</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#3b82f6', borderRadius: 24, padding: 24, marginBottom: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  label: { color: '#bfdbfe', fontSize: 14, marginBottom: 4 },
  amount: { color: '#fff', fontSize: 36, fontWeight: 'bold' },
  badge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 },
  active: { backgroundColor: '#4ade80' },
  blocked: { backgroundColor: '#f87171' },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  autonomy: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 16, padding: 16, marginBottom: 16 },
  autonomyRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  autonomyLabel: { color: '#fff', fontSize: 14 },
  autonomyValue: { color: '#fff', fontSize: 14, fontWeight: '600' },
  progress: { backgroundColor: 'rgba(255,255,255,0.3)', height: 8, borderRadius: 4, overflow: 'hidden' },
  progressFill: { backgroundColor: '#fff', height: '100%' },
  button: { backgroundColor: '#fff', borderRadius: 16, padding: 12, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  buttonText: { color: '#2563eb', fontSize: 16, fontWeight: '600' },
});