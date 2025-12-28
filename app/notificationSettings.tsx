import React, { useState } from 'react';
import { ScrollView, View, Text, Switch, StyleSheet, Alert } from 'react-native';
import { Bell, AlertCircle, Zap, TrendingUp, DollarSign } from 'lucide-react-native';

export default function NotificationSettingsScreen() {
  const [lowBalance, setLowBalance] = useState(true);
  const [rechargeConfirm, setRechargeConfirm] = useState(true);
  const [dailyReport, setDailyReport] = useState(false);
  const [weeklyReport, setWeeklyReport] = useState(true);
  const [highConsumption, setHighConsumption] = useState(true);
  const [systemUpdates, setSystemUpdates] = useState(false);

  const handleToggle = (value: boolean, setter: (val: boolean) => void) => {
    setter(value);
    Alert.alert('Succès', 'Préférence mise à jour');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
        <Text style={styles.headerSubtitle}>Gérez vos préférences de notifications</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Alertes importantes</Text>

        <View style={styles.item}>
          <View style={styles.itemLeft}>
            <View style={styles.iconOrange}>
              <AlertCircle color="#f97316" size={20} />
            </View>
            <View style={styles.itemText}>
              <Text style={styles.itemTitle}>Solde faible</Text>
              <Text style={styles.itemSubtitle}>Alerte quand le solde {'<'} 1000 FCFA</Text>
            </View>
          </View>
          <Switch
            value={lowBalance}
            onValueChange={(val) => handleToggle(val, setLowBalance)}
            trackColor={{ false: '#d1d5db', true: '#86efac' }}
            thumbColor={lowBalance ? '#16a34a' : '#f3f4f6'}
          />
        </View>

        <View style={styles.item}>
          <View style={styles.itemLeft}>
            <View style={styles.iconRed}>
              <TrendingUp color="#dc2626" size={20} />
            </View>
            <View style={styles.itemText}>
              <Text style={styles.itemTitle}>Consommation élevée</Text>
              <Text style={styles.itemSubtitle}>Alerte si consommation anormale</Text>
            </View>
          </View>
          <Switch
            value={highConsumption}
            onValueChange={(val) => handleToggle(val, setHighConsumption)}
            trackColor={{ false: '#d1d5db', true: '#86efac' }}
            thumbColor={highConsumption ? '#16a34a' : '#f3f4f6'}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Transactions</Text>

        <View style={styles.item}>
          <View style={styles.itemLeft}>
            <View style={styles.iconGreen}>
              <Zap color="#16a34a" size={20} />
            </View>
            <View style={styles.itemText}>
              <Text style={styles.itemTitle}>Confirmation de recharge</Text>
              <Text style={styles.itemSubtitle}>Notification après chaque recharge</Text>
            </View>
          </View>
          <Switch
            value={rechargeConfirm}
            onValueChange={(val) => handleToggle(val, setRechargeConfirm)}
            trackColor={{ false: '#d1d5db', true: '#86efac' }}
            thumbColor={rechargeConfirm ? '#16a34a' : '#f3f4f6'}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Rapports</Text>

        <View style={styles.item}>
          <View style={styles.itemLeft}>
            <View style={styles.iconBlue}>
              <DollarSign color="#2563eb" size={20} />
            </View>
            <View style={styles.itemText}>
              <Text style={styles.itemTitle}>Rapport quotidien</Text>
              <Text style={styles.itemSubtitle}>Résumé de consommation chaque jour</Text>
            </View>
          </View>
          <Switch
            value={dailyReport}
            onValueChange={(val) => handleToggle(val, setDailyReport)}
            trackColor={{ false: '#d1d5db', true: '#86efac' }}
            thumbColor={dailyReport ? '#16a34a' : '#f3f4f6'}
          />
        </View>

        <View style={styles.item}>
          <View style={styles.itemLeft}>
            <View style={styles.iconBlue}>
              <DollarSign color="#2563eb" size={20} />
            </View>
            <View style={styles.itemText}>
              <Text style={styles.itemTitle}>Rapport hebdomadaire</Text>
              <Text style={styles.itemSubtitle}>Statistiques chaque semaine</Text>
            </View>
          </View>
          <Switch
            value={weeklyReport}
            onValueChange={(val) => handleToggle(val, setWeeklyReport)}
            trackColor={{ false: '#d1d5db', true: '#86efac' }}
            thumbColor={weeklyReport ? '#16a34a' : '#f3f4f6'}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Système</Text>

        <View style={styles.item}>
          <View style={styles.itemLeft}>
            <View style={styles.iconPurple}>
              <Bell color="#9333ea" size={20} />
            </View>
            <View style={styles.itemText}>
              <Text style={styles.itemTitle}>Mises à jour système</Text>
              <Text style={styles.itemSubtitle}>Nouvelles fonctionnalités</Text>
            </View>
          </View>
          <Switch
            value={systemUpdates}
            onValueChange={(val) => handleToggle(val, setSystemUpdates)}
            trackColor={{ false: '#d1d5db', true: '#86efac' }}
            thumbColor={systemUpdates ? '#16a34a' : '#f3f4f6'}
          />
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>💡 Conseil</Text>
        <Text style={styles.infoText}>
          Activez les alertes de solde faible pour éviter les coupures.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  header: { padding: 16, backgroundColor: '#fff' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#1f2937' },
  headerSubtitle: { fontSize: 14, color: '#6b7280', marginTop: 4 },
  section: { backgroundColor: '#fff', marginTop: 16, padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#1f2937', marginBottom: 16 },
  item: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  itemLeft: { flexDirection: 'row', gap: 12, flex: 1 },
  iconOrange: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#fff7ed', justifyContent: 'center', alignItems: 'center' },
  iconRed: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#fef2f2', justifyContent: 'center', alignItems: 'center' },
  iconGreen: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#f0fdf4', justifyContent: 'center', alignItems: 'center' },
  iconBlue: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#eff6ff', justifyContent: 'center', alignItems: 'center' },
  iconPurple: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#faf5ff', justifyContent: 'center', alignItems: 'center' },
  itemText: { flex: 1 },
  itemTitle: { fontSize: 14, fontWeight: '500', color: '#1f2937', marginBottom: 2 },
  itemSubtitle: { fontSize: 12, color: '#6b7280', lineHeight: 16 },
  infoCard: { backgroundColor: '#eff6ff', margin: 16, padding: 16, borderRadius: 12 },
  infoTitle: { fontSize: 16, fontWeight: '600', color: '#1e40af', marginBottom: 8 },
  infoText: { fontSize: 14, color: '#1e40af', lineHeight: 20 },
});