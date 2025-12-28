import React, { useState } from 'react';
import { Alert, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface Props {
  visible: boolean;
  onClose: () => void;
  currentBalance: number;
  onConfirm: (amount: number, method: 'OM' | 'MOMO') => void;
  loading: boolean;
}

export default function RechargeModal({ visible, onClose, currentBalance, onConfirm, loading }: Props) {
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<'OM' | 'MOMO'>('OM');

  const handleConfirm = () => {
    const amt = parseFloat(amount);
    if (!amount || amt < 500) {
      Alert.alert('Erreur', 'Montant minimum: 500 FCFA');
      return;
    }
    onConfirm(amt, method);
    setAmount('');
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.header}>
            <Text style={styles.title}>Recharger</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>✕</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Montant (FCFA)</Text>
          <TextInput
            style={styles.input}
            value={amount}
            onChangeText={setAmount}
            placeholder="Ex: 5000"
            keyboardType="numeric"
          />

          <Text style={styles.label}>Méthode de paiement</Text>
          <View style={styles.methodRow}>
            <TouchableOpacity
              style={[styles.methodBtn, method === 'OM' && styles.methodBtnOM]}
              onPress={() => setMethod('OM')}
            >
              <Text style={[styles.methodText, method === 'OM' && styles.methodTextOM]}>Orange Money</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.methodBtn, method === 'MOMO' && styles.methodBtnMOMO]}
              onPress={() => setMethod('MOMO')}
            >
              <Text style={[styles.methodText, method === 'MOMO' && styles.methodTextMOMO]}>MTN MoMo</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.summary}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Solde actuel</Text>
              <Text style={styles.summaryValue}>{currentBalance.toLocaleString()} FCFA</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Nouveau solde</Text>
              <Text style={styles.summaryValueBold}>
                {(currentBalance + (parseFloat(amount) || 0)).toLocaleString()} FCFA
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.confirmBtn, loading && styles.confirmBtnDisabled]}
            onPress={handleConfirm}
            disabled={loading}
          >
            <Text style={styles.confirmText}>{loading ? 'Traitement...' : 'Confirmer la recharge'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modal: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, maxHeight: '80%' },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#1f2937' },
  close: { fontSize: 24, color: '#9ca3af' },
  label: { fontSize: 14, color: '#6b7280', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#d1d5db', borderRadius: 12, padding: 12, fontSize: 16, marginBottom: 16 },
  methodRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  methodBtn: { flex: 1, borderWidth: 2, borderColor: '#e5e7eb', borderRadius: 12, padding: 16, alignItems: 'center' },
  methodBtnOM: { borderColor: '#f97316', backgroundColor: '#fff7ed' },
  methodBtnMOMO: { borderColor: '#eab308', backgroundColor: '#fefce8' },
  methodText: { fontSize: 14, fontWeight: '600', color: '#6b7280' },
  methodTextOM: { color: '#f97316' },
  methodTextMOMO: { color: '#eab308' },
  summary: { backgroundColor: '#eff6ff', borderRadius: 12, padding: 16, marginBottom: 16 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  summaryLabel: { fontSize: 14, color: '#6b7280' },
  summaryValue: { fontSize: 14, fontWeight: '500', color: '#1f2937' },
  summaryValueBold: { fontSize: 14, fontWeight: 'bold', color: '#2563eb' },
  confirmBtn: { backgroundColor: '#2563eb', borderRadius: 12, padding: 16, alignItems: 'center' },
  confirmBtnDisabled: { backgroundColor: '#d1d5db' },
  confirmText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});