import { AlertCircle, BarChart3, Droplet, TrendingDown, TrendingUp } from 'lucide-react-native';
import React from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import BalanceCard from '@/components/BalanceCard';
import { ConsumptionDay, MeterData } from './types';
import "react/compiler-runtime";

interface Props {
  meterData: MeterData;
  consumptionData: ConsumptionDay[];
  onRecharge: () => void;
  refreshing: boolean;
  onRefresh: () => void;
}

export default function HomeScreen({ meterData, consumptionData, onRecharge, refreshing, onRefresh }: Props) {
  const daysUntilEmpty = Math.floor(meterData.balance / (meterData.dailyUsage * meterData.pricePerLiter));
  const balancePercent = Math.min((meterData.balance / 10000) * 100, 100);

  return (
    <ScrollView style={styles.container} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
      <BalanceCard
        balance={meterData.balance}
        status={meterData.status}
        daysUntilEmpty={daysUntilEmpty}
        balancePercent={balancePercent}
        onRecharge={onRecharge}
      />

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <View style={styles.statHeader}>
            <View style={styles.iconBlue}>
              <Droplet color="#2563eb" size={20} />
            </View>
            <View>
              <Text style={styles.statLabel}>Aujourd'hui</Text>
              <Text style={styles.statValue}>{meterData.dailyUsage}L</Text>
            </View>
          </View>
          <View style={styles.trend}>
            <TrendingDown color="#16a34a" size={14} />
            <Text style={styles.trendGreen}>-8% vs hier</Text>
          </View>
        </View>

        <View style={styles.stat}>
          <View style={styles.statHeader}>
            <View style={styles.iconPurple}>
              <BarChart3 color="#9333ea" size={20} />
            </View>
            <View>
              <Text style={styles.statLabel}>Ce mois</Text>
              <Text style={styles.statValue}>{meterData.consumption}L</Text>
            </View>
          </View>
          <View style={styles.trend}>
            <TrendingUp color="#dc2626" size={14} />
            <Text style={styles.trendRed}>+12% vs mois dernier</Text>
          </View>
        </View>
      </View>

      <View style={styles.chart}>
        <Text style={styles.chartTitle}>Consommation hebdomadaire</Text>
        <View style={styles.bars}>
          {consumptionData.map((item, idx) => (
            <View key={idx} style={styles.barContainer}>
              <View style={styles.barBg}>
                <View style={[styles.barFill, { height: `${(item.liters / 60) * 100}%` }]} />
              </View>
              <Text style={styles.barLabel}>{item.day}</Text>
            </View>
          ))}
        </View>
      </View>

      {meterData.balance < 1000 && (
        <View style={styles.alert}>
          <AlertCircle color="#f97316" size={24} />
          <View style={styles.alertContent}>
            <Text style={styles.alertTitle}>Solde faible !</Text>
            <Text style={styles.alertText}>Rechargez pour éviter la coupure d'eau.</Text>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  statsRow: { flexDirection: 'row', gap: 16, marginBottom: 16 },
  stat: { flex: 1, backgroundColor: '#fff', borderRadius: 16, padding: 16 },
  statHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 8 },
  iconBlue: { backgroundColor: '#dbeafe', padding: 8, borderRadius: 12 },
  iconPurple: { backgroundColor: '#f3e8ff', padding: 8, borderRadius: 12 },
  statLabel: { fontSize: 12, color: '#6b7280' },
  statValue: { fontSize: 20, fontWeight: 'bold', color: '#1f2937' },
  trend: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  trendGreen: { fontSize: 12, color: '#16a34a' },
  trendRed: { fontSize: 12, color: '#dc2626' },
  chart: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 16 },
  chartTitle: { fontSize: 16, fontWeight: '600', color: '#1f2937', marginBottom: 16 },
  bars: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 160 },
  barContainer: { flex: 1, alignItems: 'center', gap: 8 },
  barBg: { width: '80%', flex: 1, backgroundColor: '#f3f4f6', borderTopLeftRadius: 8, borderTopRightRadius: 8, justifyContent: 'flex-end' },
  barFill: { width: '100%', backgroundColor: '#3b82f6', borderTopLeftRadius: 8, borderTopRightRadius: 8, minHeight: 20 },
  barLabel: { fontSize: 12, color: '#6b7280' },
  alert: { backgroundColor: '#fff7ed', borderLeftWidth: 4, borderLeftColor: '#f97316', borderRadius: 12, padding: 16, flexDirection: 'row', gap: 12 },
  alertContent: { flex: 1 },
  alertTitle: { fontSize: 16, fontWeight: '600', color: '#78350f', marginBottom: 4 },
  alertText: { fontSize: 14, color: '#92400e' },
});