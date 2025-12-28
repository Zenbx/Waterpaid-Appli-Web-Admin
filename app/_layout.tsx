import RechargeModal from '@/components/RechargeModal';
import { Bell, History, Home, RefreshCw, Settings } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Alert, SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import HistoryScreen from './(tabs)/history';
import HomeScreen from './home';
import NotificationsScreen from './(tabs)/notifications';
import SettingsScreen from './(tabs)/settings';
import { fetchMeterData, sendRecharge } from'./apiService';
import { ConsumptionDay, METER_ID, MeterData, Notification, Recharge, Tab } from './types';

export default function RootLayout() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [refreshing, setRefreshing] = useState(false);
  const [meterData, setMeterData] = useState<MeterData>({
    balance: 9000,
    consumption: 1234,
    status: 'active',
    dailyUsage: 45,
    lastRecharge: '2024-12-18',
    pricePerLiter: 0.5,
  });

  const [rechargeHistory, setRechargeHistory] = useState<Recharge[]>([
    { id: 1, date: '2024-12-18', amount: 5000, method: 'OM', status: 'success' },
    { id: 2, date: '2024-12-15', amount: 10000, method: 'MOMO', status: 'success' },
    { id: 3, date: '2024-12-10', amount: 3000, method: 'OM', status: 'success' },
  ]);

  const [consumptionData] = useState<ConsumptionDay[]>([
    { day: 'Lun', liters: 42 },
    { day: 'Mar', liters: 38 },
    { day: 'Mer', liters: 51 },
    { day: 'Jeu', liters: 45 },
    { day: 'Ven', liters: 48 },
    { day: 'Sam', liters: 55 },
    { day: 'Dim', liters: 50 },
  ]);

  const [notifications, setNotifications] = useState<Notification[]>([
    { id: 1, type: 'warning', message: 'Votre solde est faible (< 1000 FCFA)', time: '2h', read: false },
    { id: 2, type: 'success', message: 'Recharge de 5000 FCFA effectuée', time: '5h', read: false },
    { id: 3, type: 'info', message: 'Consommation journalière: 45L', time: '1j', read: true },
  ]);

  const [showRechargeModal, setShowRechargeModal] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadMeterData();
    const interval = setInterval(loadMeterData, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadMeterData = async () => {
    const data = await fetchMeterData();
    if (data) setMeterData(data);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadMeterData();
    setRefreshing(false);
  };

  const handleRecharge = async (amount: number, method: 'OM' | 'MOMO') => {
    setLoading(true);
    const success = await sendRecharge(amount, method);

    if (success) {
      const newRecharge: Recharge = {
        id: Date.now(),
        date: new Date().toISOString().split('T')[0],
        amount,
        method,
        status: 'success',
      };

      setRechargeHistory([newRecharge, ...rechargeHistory]);
      setMeterData({ ...meterData, balance: meterData.balance + amount });
      setNotifications([
        {
          id: Date.now(),
          type: 'success',
          message: `Recharge de ${amount} FCFA effectuée`,
          time: "À l'instant",
          read: false,
        },
        ...notifications,
      ]);

      setShowRechargeModal(false);
      Alert.alert('Succès', 'Recharge effectuée!');
    } else {
      Alert.alert('Erreur', 'Impossible de recharger');
    }

    setLoading(false);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Mon Compteur</Text>
          <Text style={styles.headerSubtitle}>ID: {METER_ID}</Text>
        </View>
        <TouchableOpacity style={styles.refresh} onPress={loadMeterData}>
          <RefreshCw color="#6b7280" size={20} />
        </TouchableOpacity>
      </View>

      {activeTab === 'home' && (
        <HomeScreen
          meterData={meterData}
          consumptionData={consumptionData}
          onRecharge={() => setShowRechargeModal(true)}
          refreshing={refreshing}
          onRefresh={onRefresh}
        />
      )}
      {activeTab === 'history' && <HistoryScreen rechargeHistory={rechargeHistory} />}
      {activeTab === 'notifications' && <NotificationsScreen notifications={notifications} />}
      {activeTab === 'settings' && <SettingsScreen meterData={meterData} />}

      <View style={styles.tabBar}>
        <TouchableOpacity style={styles.tab} onPress={() => setActiveTab('home')}>
          <Home color={activeTab === 'home' ? '#2563eb' : '#9ca3af'} size={24} />
          <Text style={[styles.tabLabel, activeTab === 'home' && styles.tabActive]}>Accueil</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tab} onPress={() => setActiveTab('history')}>
          <History color={activeTab === 'history' ? '#2563eb' : '#9ca3af'} size={24} />
          <Text style={[styles.tabLabel, activeTab === 'history' && styles.tabActive]}>Historique</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tab} onPress={() => setActiveTab('notifications')}>
          <View>
            <Bell color={activeTab === 'notifications' ? '#2563eb' : '#9ca3af'} size={24} />
            {unreadCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{unreadCount}</Text>
              </View>
            )}
          </View>
          <Text style={[styles.tabLabel, activeTab === 'notifications' && styles.tabActive]}>Alertes</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tab} onPress={() => setActiveTab('settings')}>
          <Settings color={activeTab === 'settings' ? '#2563eb' : '#9ca3af'} size={24} />
          <Text style={[styles.tabLabel, activeTab === 'settings' && styles.tabActive]}>Réglages</Text>
        </TouchableOpacity>
      </View>

      <RechargeModal
        visible={showRechargeModal}
        onClose={() => setShowRechargeModal(false)}
        currentBalance={meterData.balance}
        onConfirm={handleRecharge}
        loading={loading}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#1f2937' },
  headerSubtitle: { fontSize: 14, color: '#6b7280' },
  refresh: { padding: 8, backgroundColor: '#f3f4f6', borderRadius: 12 },
  tabBar: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#e5e7eb', paddingVertical: 8 },
  tab: { flex: 1, alignItems: 'center', gap: 4, paddingVertical: 8 },
  tabLabel: { fontSize: 12, fontWeight: '500', color: '#9ca3af' },
  tabActive: { color: '#2563eb' },
  badge: { position: 'absolute', top: -4, right: -4, backgroundColor: '#ef4444', borderRadius: 10, minWidth: 20, height: 20, justifyContent: 'center', alignItems: 'center' },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
});