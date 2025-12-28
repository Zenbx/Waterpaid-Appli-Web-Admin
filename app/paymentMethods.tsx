import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet, Alert, TextInput, Modal } from 'react-native';
import { CreditCard, Plus, Trash2, Check } from 'lucide-react-native';

interface PaymentMethod {
  id: number;
  type: 'OM' | 'MOMO';
  number: string;
  isDefault: boolean;
}

export default function PaymentMethodsScreen() {
  const [methods, setMethods] = useState<PaymentMethod[]>([
    { id: 1, type: 'OM', number: '+237 670 123 456', isDefault: true },
    { id: 2, type: 'MOMO', number: '+237 680 234 567', isDefault: false },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newType, setNewType] = useState<'OM' | 'MOMO'>('OM');
  const [newNumber, setNewNumber] = useState('');

  const handleSetDefault = (id: number) => {
    setMethods(methods.map(m => ({ ...m, isDefault: m.id === id })));
    Alert.alert('Succès', 'Méthode par défaut modifiée');
  };

  const handleDelete = (id: number) => {
    Alert.alert(
      'Confirmation',
      'Supprimer cette méthode ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => {
            setMethods(methods.filter(m => m.id !== id));
            Alert.alert('Succès', 'Méthode supprimée');
          },
        },
      ]
    );
  };

  const handleAdd = () => {
    if (!newNumber || newNumber.length < 9) {
      Alert.alert('Erreur', 'Numéro invalide');
      return;
    }

    const newMethod: PaymentMethod = {
      id: Date.now(),
      type: newType,
      number: newNumber,
      isDefault: methods.length === 0,
    };

    setMethods([...methods, newMethod]);
    setNewNumber('');
    setShowAddModal(false);
    Alert.alert('Succès', 'Méthode ajoutée');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Méthodes de paiement</Text>
        <Text style={styles.headerSubtitle}>Gérez vos comptes mobile money</Text>
      </View>

      <View style={styles.card}>
        {methods.map((method) => (
          <View key={method.id} style={styles.methodCard}>
            <View style={styles.methodLeft}>
              <View style={[styles.methodIcon, method.type === 'OM' ? styles.iconOM : styles.iconMOMO]}>
                <CreditCard color={method.type === 'OM' ? '#f97316' : '#eab308'} size={24} />
              </View>
              <View>
                <Text style={styles.methodType}>
                  {method.type === 'OM' ? 'Orange Money' : 'MTN Mobile Money'}
                </Text>
                <Text style={styles.methodNumber}>{method.number}</Text>
                {method.isDefault && (
                  <View style={styles.defaultBadge}>
                    <Check color="#16a34a" size={12} />
                    <Text style={styles.defaultText}>Par défaut</Text>
                  </View>
                )}
              </View>
            </View>

            <View style={styles.methodActions}>
              {!method.isDefault && (
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => handleSetDefault(method.id)}
                >
                  <Text style={styles.actionButtonText}>Définir</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDelete(method.id)}
              >
                <Trash2 color="#dc2626" size={20} />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.addButton} onPress={() => setShowAddModal(true)}>
        <Plus color="#2563eb" size={20} />
        <Text style={styles.addButtonText}>Ajouter une méthode</Text>
      </TouchableOpacity>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>💡 Information</Text>
        <Text style={styles.infoText}>
          La méthode par défaut sera utilisée automatiquement.
        </Text>
      </View>

      <Modal visible={showAddModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Ajouter une méthode</Text>

            <Text style={styles.label}>Type de compte</Text>
            <View style={styles.typeRow}>
              <TouchableOpacity
                style={[styles.typeButton, newType === 'OM' && styles.typeButtonActive]}
                onPress={() => setNewType('OM')}
              >
                <Text style={[styles.typeText, newType === 'OM' && styles.typeTextActive]}>
                  Orange Money
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.typeButton, newType === 'MOMO' && styles.typeButtonActiveMOMO]}
                onPress={() => setNewType('MOMO')}
              >
                <Text style={[styles.typeText, newType === 'MOMO' && styles.typeTextActiveMOMO]}>
                  MTN MoMo
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.label}>Numéro de téléphone</Text>
            <TextInput
              style={styles.input}
              value={newNumber}
              onChangeText={setNewNumber}
              placeholder="+237 XXX XXX XXX"
              keyboardType="phone-pad"
            />

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => {
                  setShowAddModal(false);
                  setNewNumber('');
                }}
              >
                <Text style={styles.cancelButtonText}>Annuler</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.confirmButton} onPress={handleAdd}>
                <Text style={styles.confirmButtonText}>Ajouter</Text>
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
  card: { margin: 16, gap: 12 },
  methodCard: { backgroundColor: '#fff', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#e5e7eb' },
  methodLeft: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  methodIcon: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  iconOM: { backgroundColor: '#fff7ed' },
  iconMOMO: { backgroundColor: '#fefce8' },
  methodType: { fontSize: 16, fontWeight: '600', color: '#1f2937' },
  methodNumber: { fontSize: 14, color: '#6b7280', marginTop: 2 },
  defaultBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  defaultText: { fontSize: 12, color: '#16a34a', fontWeight: '500' },
  methodActions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  actionButton: { backgroundColor: '#eff6ff', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  actionButtonText: { fontSize: 12, color: '#2563eb', fontWeight: '500' },
  deleteButton: { padding: 8 },
  addButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#fff', margin: 16, padding: 16, borderRadius: 12, borderWidth: 2, borderColor: '#2563eb', borderStyle: 'dashed' },
  addButtonText: { fontSize: 16, color: '#2563eb', fontWeight: '600' },
  infoCard: { backgroundColor: '#eff6ff', margin: 16, padding: 16, borderRadius: 12 },
  infoTitle: { fontSize: 16, fontWeight: '600', color: '#1e40af', marginBottom: 8 },
  infoText: { fontSize: 14, color: '#1e40af', lineHeight: 20 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 16 },
  modal: { backgroundColor: '#fff', borderRadius: 24, padding: 24 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#1f2937', marginBottom: 24 },
  label: { fontSize: 14, color: '#6b7280', marginBottom: 8 },
  typeRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  typeButton: { flex: 1, borderWidth: 2, borderColor: '#e5e7eb', borderRadius: 12, padding: 12, alignItems: 'center' },
  typeButtonActive: { borderColor: '#f97316', backgroundColor: '#fff7ed' },
  typeButtonActiveMOMO: { borderColor: '#eab308', backgroundColor: '#fefce8' },
  typeText: { fontSize: 14, fontWeight: '600', color: '#6b7280' },
  typeTextActive: { color: '#f97316' },
  typeTextActiveMOMO: { color: '#eab308' },
  input: { borderWidth: 1, borderColor: '#d1d5db', borderRadius: 12, padding: 12, fontSize: 16, marginBottom: 24 },
  modalActions: { flexDirection: 'row', gap: 12 },
  cancelButton: { flex: 1, padding: 12, borderRadius: 12, backgroundColor: '#f3f4f6', alignItems: 'center' },
  cancelButtonText: { fontSize: 16, fontWeight: '600', color: '#6b7280' },
  confirmButton: { flex: 1, padding: 12, borderRadius: 12, backgroundColor: '#2563eb', alignItems: 'center' },
  confirmButtonText: { fontSize: 16, fontWeight: '600', color: '#fff' },
});