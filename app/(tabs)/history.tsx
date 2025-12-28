import { Smartphone } from 'lucide-react-native';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Recharge } from '../types';

interface Props {
  rechargeHistory: Recharge[];
}

export default function HistoryScreen({ rechargeHistory }: Props) {
  const total = rechargeHistory.reduce((sum, r) => sum + r.amount, 0);
  const avg = total / rechargeHistory.length || 0;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Historique des recharges</Text>
        {rechargeHistory.map((r) => (
          <View key={r.id} style={styles.item}>
            <View style={styles.left}>
              <View style={[styles.icon, r.method === 'OM' ? styles.iconOM : styles.iconMOMO]}>
                <Smartphone color={r.method === 'OM' ? '#f97316' : '#eab308'} size={20} />
              </View>
              <View>
                <Text style={styles.method}>{r.method === 'OM' ? 'Orange Money' : 'MTN MoMo'}</Text>
                <Text style={styles.date}>{r.date}</Text>
              </View>
            </View>
            <View style={styles.right}>
              <Text style={styles.amount}>+{r.amount.toLocaleString()} FCFA</Text>
              <Text style={styles.status}>Succès</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Statistiques mensuelles</Text>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Total rechargé</Text>
          <Text style={styles.statValue}>{total.toLocaleString()} FCFA</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Nombre de recharges</Text>
          <Text style={styles.statValue}>{rechargeHistory.length}</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Montant moyen</Text>
          <Text style={styles.statValue}>{Math.round(avg).toLocaleString()} FCFA</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 16 },
  title: { fontSize: 16, fontWeight: '600', color: '#1f2937', marginBottom: 16 },
  item: { flexDirection: 'row', justifyContent: 'space-between', padding: 12, backgroundColor: '#f9fafb', borderRadius: 12, marginBottom: 12 },
  left: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  icon: { padding: 8, borderRadius: 12 },
  iconOM: { backgroundColor: '#fff7ed' },
  iconMOMO: { backgroundColor: '#fefce8' },
  method: { fontSize: 14, fontWeight: '500', color: '#1f2937' },
  date: { fontSize: 12, color: '#6b7280' },
  right: { alignItems: 'flex-end' },
  amount: { fontSize: 14, fontWeight: 'bold', color: '#16a34a' },
  status: { fontSize: 12, color: '#6b7280' },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  statLabel: { fontSize: 14, color: '#6b7280' },
  statValue: { fontSize: 14, fontWeight: 'bold', color: '#1f2937' },
});