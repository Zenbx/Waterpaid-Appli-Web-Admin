import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { User, Phone, Bell, Lock, LogOut, ChevronRight } from 'lucide-react-native';
import { METER_ID, MeterData } from '../types';

interface Props {
  meterData: MeterData;
  onNavigate?: (
    screen: 'home' | 'history' | 'notifications' | 'settings' | 'profile' | 'payment' | 'notificationSettings' | 'security'
  ) => void;
}

export default function SettingsScreen({ meterData, onNavigate }: Props) {
  const handleLogout = () => {
    if (onNavigate) {
      onNavigate('home');
    }
  };
  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <TouchableOpacity style={styles.item} onPress={() => onNavigate?.('profile')}>
          <View style={styles.left}>
            <User color="#6b7280" size={20} />
            <Text style={styles.text}>Mon profil</Text>
          </View>
          <ChevronRight color="#9ca3af" size={20} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.item} onPress={() => onNavigate?.('payment')}>
          <View style={styles.left}>
            <Phone color="#6b7280" size={20} />
            <Text style={styles.text}>Méthodes de paiement</Text>
          </View>
          <ChevronRight color="#9ca3af" size={20} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.item} onPress={() => onNavigate?.('notificationSettings')}>
          <View style={styles.left}>
            <Bell color="#6b7280" size={20} />
            <Text style={styles.text}>Notifications</Text>
          </View>
          <ChevronRight color="#9ca3af" size={20} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.item} onPress={() => onNavigate?.('security')}>
          <View style={styles.left}>
            <Lock color="#6b7280" size={20} />
            <Text style={styles.text}>Sécurité</Text>
          </View>
          <ChevronRight color="#9ca3af" size={20} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.itemDanger} onPress={handleLogout}>
          <LogOut color="#dc2626" size={20} />
          <Text style={styles.textDanger}>Se déconnecter</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.title}>Informations du compteur</Text>
        <View style={styles.row}>
          <Text style={styles.label}>ID Compteur</Text>
          <Text style={styles.value}>{METER_ID}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Date d'installation</Text>
          <Text style={styles.value}>15 Jan 2024</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Tarif</Text>
          <Text style={styles.value}>{meterData.pricePerLiter} FCFA/L</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Compteur d'Eau Prépayé v1.0</Text>
        <Text style={styles.footerText}>© 2024 - Tous droits réservés</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { backgroundColor: '#fff', borderRadius: 16, overflow: 'hidden', marginBottom: 16 },
  item: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  left: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  text: { fontSize: 14, color: '#1f2937' },
  itemDanger: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 },
  textDanger: { fontSize: 14, fontWeight: '500', color: '#dc2626' },
  infoCard: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 16 },
  title: { fontSize: 16, fontWeight: '600', color: '#1f2937', marginBottom: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  label: { fontSize: 14, color: '#6b7280' },
  value: { fontSize: 14, fontWeight: '500', color: '#1f2937' },
  footer: { alignItems: 'center', paddingVertical: 16 },
  footerText: { fontSize: 12, color: '#9ca3af' },
});