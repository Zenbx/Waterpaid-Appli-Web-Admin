import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet, Switch, TextInput, Modal, Alert } from 'react-native';
import { Lock, Key, Smartphone, Eye, EyeOff, Shield, CheckCircle } from 'lucide-react-native';

export default function SecurityScreen() {
  const [biometric, setBiometric] = useState(true);
  const [pinEnabled, setPinEnabled] = useState(false);
  const [twoFactor, setTwoFactor] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChangePassword = () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert('Erreur', 'Les mots de passe ne correspondent pas');
      return;
    }
    if (newPassword.length < 6) {
      Alert.alert('Erreur', 'Le mot de passe doit contenir au moins 6 caractères');
      return;
    }
    
    setShowChangePassword(false);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    Alert.alert('Succès', 'Mot de passe modifié avec succès');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Sécurité</Text>
        <Text style={styles.headerSubtitle}>Protégez votre compte</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Connexion et authentification</Text>

        <TouchableOpacity style={styles.item} onPress={() => setShowChangePassword(true)}>
          <View style={styles.itemLeft}>
            <View style={styles.iconBlue}>
              <Lock color="#2563eb" size={20} />
            </View>
            <View style={styles.itemText}>
              <Text style={styles.itemTitle}>Changer le mot de passe</Text>
              <Text style={styles.itemSubtitle}>Dernière modification: Il y a 30 jours</Text>
            </View>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <View style={styles.item}>
          <View style={styles.itemLeft}>
            <View style={styles.iconPurple}>
              <Smartphone color="#9333ea" size={20} />
            </View>
            <View style={styles.itemText}>
              <Text style={styles.itemTitle}>Authentification biométrique</Text>
              <Text style={styles.itemSubtitle}>Empreinte digitale ou Face ID</Text>
            </View>
          </View>
          <Switch
            value={biometric}
            onValueChange={setBiometric}
            trackColor={{ false: '#d1d5db', true: '#86efac' }}
            thumbColor={biometric ? '#16a34a' : '#f3f4f6'}
          />
        </View>

        <View style={styles.item}>
          <View style={styles.itemLeft}>
            <View style={styles.iconOrange}>
              <Key color="#f97316" size={20} />
            </View>
            <View style={styles.itemText}>
              <Text style={styles.itemTitle}>Code PIN</Text>
              <Text style={styles.itemSubtitle}>Code à 4 chiffres pour ouvrir l'app</Text>
            </View>
          </View>
          <Switch
            value={pinEnabled}
            onValueChange={setPinEnabled}
            trackColor={{ false: '#d1d5db', true: '#86efac' }}
            thumbColor={pinEnabled ? '#16a34a' : '#f3f4f6'}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Sécurité avancée</Text>

        <View style={styles.item}>
          <View style={styles.itemLeft}>
            <View style={styles.iconGreen}>
              <Shield color="#16a34a" size={20} />
            </View>
            <View style={styles.itemText}>
              <Text style={styles.itemTitle}>Authentification à deux facteurs</Text>
              <Text style={styles.itemSubtitle}>Code de vérification par SMS</Text>
            </View>
          </View>
          <Switch
            value={twoFactor}
            onValueChange={setTwoFactor}
            trackColor={{ false: '#d1d5db', true: '#86efac' }}
            thumbColor={twoFactor ? '#16a34a' : '#f3f4f6'}
          />
        </View>

        <TouchableOpacity style={styles.item}>
          <View style={styles.itemLeft}>
            <View style={styles.iconBlue}>
              <Smartphone color="#2563eb" size={20} />
            </View>
            <View style={styles.itemText}>
              <Text style={styles.itemTitle}>Appareils connectés</Text>
              <Text style={styles.itemSubtitle}>2 appareils actifs</Text>
            </View>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Historique de sécurité</Text>

        <View style={styles.activityCard}>
          <View style={styles.activityItem}>
            <CheckCircle color="#16a34a" size={16} />
            <Text style={styles.activityText}>Connexion réussie - Aujourd'hui à 10:30</Text>
          </View>
          <View style={styles.activityItem}>
            <CheckCircle color="#16a34a" size={16} />
            <Text style={styles.activityText}>Changement de mot de passe - Il y a 30 jours</Text>
          </View>
          <View style={styles.activityItem}>
            <CheckCircle color="#16a34a" size={16} />
            <Text style={styles.activityText}>Appareil ajouté - Il y a 45 jours</Text>
          </View>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>🔒 Recommandations</Text>
        <Text style={styles.infoText}>
          • Utilisez un mot de passe unique et complexe{'\n'}
          • Activez l'authentification à deux facteurs{'\n'}
          • Ne partagez jamais vos identifiants
        </Text>
      </View>

      <Modal visible={showChangePassword} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Changer le mot de passe</Text>

            <Text style={styles.label}>Mot de passe actuel</Text>
            <View style={styles.passwordInput}>
              <TextInput
                style={styles.input}
                value={currentPassword}
                onChangeText={setCurrentPassword}
                secureTextEntry={!showCurrent}
                placeholder="••••••••"
              />
              <TouchableOpacity onPress={() => setShowCurrent(!showCurrent)}>
                {showCurrent ? <EyeOff color="#6b7280" size={20} /> : <Eye color="#6b7280" size={20} />}
              </TouchableOpacity>
            </View>

            <Text style={styles.label}>Nouveau mot de passe</Text>
            <View style={styles.passwordInput}>
              <TextInput
                style={styles.input}
                value={newPassword}
                onChangeText={setNewPassword}
                secureTextEntry={!showNew}
                placeholder="••••••••"
              />
              <TouchableOpacity onPress={() => setShowNew(!showNew)}>
                {showNew ? <EyeOff color="#6b7280" size={20} /> : <Eye color="#6b7280" size={20} />}
              </TouchableOpacity>
            </View>

            <Text style={styles.label}>Confirmer le mot de passe</Text>
            <View style={styles.passwordInput}>
              <TextInput
                style={styles.input}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirm}
                placeholder="••••••••"
              />
              <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
                {showConfirm ? <EyeOff color="#6b7280" size={20} /> : <Eye color="#6b7280" size={20} />}
              </TouchableOpacity>
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowChangePassword(false)}
              >
                <Text style={styles.cancelButtonText}>Annuler</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.confirmButton} onPress={handleChangePassword}>
                <Text style={styles.confirmButtonText}>Modifier</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  iconBlue: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#eff6ff', justifyContent: 'center', alignItems: 'center' },
  iconPurple: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#faf5ff', justifyContent: 'center', alignItems: 'center' },
  iconOrange: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#fff7ed', justifyContent: 'center', alignItems: 'center' },
  iconGreen: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#f0fdf4', justifyContent: 'center', alignItems: 'center' },
  itemText: { flex: 1 },
  itemTitle: { fontSize: 14, fontWeight: '500', color: '#1f2937', marginBottom: 2 },
  itemSubtitle: { fontSize: 12, color: '#6b7280' },
  arrow: { fontSize: 24, color: '#9ca3af' },
  activityCard: { backgroundColor: '#f9fafb', borderRadius: 12, padding: 12 },
  activityItem: { flexDirection: 'row', gap: 8, marginBottom: 8, alignItems: 'center' },
  activityText: { fontSize: 13, color: '#6b7280', flex: 1 },
  infoCard: { backgroundColor: '#eff6ff', margin: 16, padding: 16, borderRadius: 12 },
  infoTitle: { fontSize: 16, fontWeight: '600', color: '#1e40af', marginBottom: 8 },
  infoText: { fontSize: 14, color: '#1e40af', lineHeight: 22 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 16 },
  modal: { backgroundColor: '#fff', borderRadius: 24, padding: 24 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#1f2937', marginBottom: 24 },
  label: { fontSize: 14, color: '#6b7280', marginBottom: 8 },
  passwordInput: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#d1d5db', borderRadius: 12, paddingHorizontal: 12, marginBottom: 16 },
  input: { flex: 1, padding: 12, fontSize: 16 },
  modalActions: { flexDirection: 'row', gap: 12, marginTop: 8 },
  cancelButton: { flex: 1, padding: 12, borderRadius: 12, backgroundColor: '#f3f4f6', alignItems: 'center' },
  cancelButtonText: { fontSize: 16, fontWeight: '600', color: '#6b7280' },
  confirmButton: { flex: 1, padding: 12, borderRadius: 12, backgroundColor: '#2563eb', alignItems: 'center' },
  confirmButtonText: { fontSize: 16, fontWeight: '600', color: '#fff' },
});