import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet, StatusBar, Alert } from 'react-native';
import { Home, History, Bell, Settings, RefreshCw } from 'lucide-react-native';
import { METER_ID, MeterData, Recharge, Notification, ConsumptionDay, Tab } from './app/types';
import { fetchMeterData, sendRecharge } from './app/apiService';
import HomeScreen from './app/home';
import HistoryScreen from './app/(tabs)/history';
import NotificationsScreen from './app/(tabs)/notifications';
import SettingsScreen from './app/(tabs)/settings';
import ProfileScreen from './app/profile';
import PaymentMethodsScreen from './app/paymentMethods';
import NotificationSettingsScreen from './app/notificationSettings';
import SecurityScreen from './app/security';
import RechargeModal from './components/RechargeModal';

type Screen = 'home' | 'history' | 'notifications' | 'settings' | 'profile' | 'payment' | 'notificationSettings' | 'security';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('home');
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

      {activeScreen === 'home' && (
        <HomeScreen
          meterData={meterData}
          consumptionData={consumptionData}
          onRecharge={() => setShowRechargeModal(true)}
          refreshing={refreshing}
          onRefresh={onRefresh}
        />
      )}
      {activeScreen === 'history' && <HistoryScreen rechargeHistory={rechargeHistory} />}
      {activeScreen === 'notifications' && <NotificationsScreen notifications={notifications} />}
      {activeScreen === 'settings' && <SettingsScreen meterData={meterData} onNavigate={setActiveScreen} />}
      {activeScreen === 'profile' && <ProfileScreen />}
      {activeScreen === 'payment' && <PaymentMethodsScreen />}
      {activeScreen === 'notificationSettings' && <NotificationSettingsScreen />}
      {activeScreen === 'security' && <SecurityScreen />}

      {['home', 'history', 'notifications', 'settings'].includes(activeScreen) && (
        <View style={styles.tabBar}>
          <TouchableOpacity style={styles.tab} onPress={() => setActiveScreen('home')}>
            <Home color={activeScreen === 'home' ? '#2563eb' : '#9ca3af'} size={24} />
            <Text style={[styles.tabLabel, activeScreen === 'home' && styles.tabActive]}>Accueil</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.tab} onPress={() => setActiveScreen('history')}>
            <History color={activeScreen === 'history' ? '#2563eb' : '#9ca3af'} size={24} />
            <Text style={[styles.tabLabel, activeScreen === 'history' && styles.tabActive]}>Historique</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.tab} onPress={() => setActiveScreen('notifications')}>
            <View>
              <Bell color={activeScreen === 'notifications' ? '#2563eb' : '#9ca3af'} size={24} />
              {unreadCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{unreadCount}</Text>
                </View>
              )}
            </View>
            <Text style={[styles.tabLabel, activeScreen === 'notifications' && styles.tabActive]}>Alertes</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.tab} onPress={() => setActiveScreen('settings')}>
            <Settings color={activeScreen === 'settings' ? '#2563eb' : '#9ca3af'} size={24} />
            <Text style={[styles.tabLabel, activeScreen === 'settings' && styles.tabActive]}>Réglages</Text>
          </TouchableOpacity>
        </View>
      )}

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