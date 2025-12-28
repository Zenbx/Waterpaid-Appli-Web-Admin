import React, { useState } from 'react';
import { ScrollView, View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { User, Mail, Phone, MapPin, Calendar, Save, Camera } from 'lucide-react-native';

export default function ProfileScreen() {
  const [name, setName] = useState('Jean Mballa');
  const [email, setEmail] = useState('jean.mballa@example.com');
  const [phone, setPhone] = useState('+237 670 123 456');
  const [address, setAddress] = useState('Douala, Akwa');
  const [birthDate, setBirthDate] = useState('15/03/1990');

  const handleSave = () => {
    Alert.alert('Succès', 'Profil mis à jour avec succès !');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.avatarSection}>
        <View style={styles.avatar}>
          <User color="#2563eb" size={60} />
        </View>
        <TouchableOpacity style={styles.cameraButton}>
          <Camera color="#fff" size={20} />
        </TouchableOpacity>
        <Text style={styles.avatarText}>Changer la photo</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Informations personnelles</Text>

        <View style={styles.inputGroup}>
          <View style={styles.inputIcon}>
            <User color="#6b7280" size={20} />
          </View>
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Nom complet</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Votre nom"
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <View style={styles.inputIcon}>
            <Mail color="#6b7280" size={20} />
          </View>
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="votre@email.com"
              keyboardType="email-address"
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <View style={styles.inputIcon}>
            <Phone color="#6b7280" size={20} />
          </View>
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Téléphone</Text>
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              placeholder="+237 XXX XXX XXX"
              keyboardType="phone-pad"
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <View style={styles.inputIcon}>
            <MapPin color="#6b7280" size={20} />
          </View>
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Adresse</Text>
            <TextInput
              style={styles.input}
              value={address}
              onChangeText={setAddress}
              placeholder="Votre adresse"
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <View style={styles.inputIcon}>
            <Calendar color="#6b7280" size={20} />
          </View>
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Date de naissance</Text>
            <TextInput
              style={styles.input}
              value={birthDate}
              onChangeText={setBirthDate}
              placeholder="JJ/MM/AAAA"
            />
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Informations du compte</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>ID Compteur</Text>
          <Text style={styles.infoValue}>MTR001</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Date d'inscription</Text>
          <Text style={styles.infoValue}>15 Jan 2024</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Type de compte</Text>
          <Text style={styles.infoValue}>Résidentiel</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Save color="#fff" size={20} />
        <Text style={styles.saveButtonText}>Enregistrer les modifications</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  avatarSection: { alignItems: 'center', paddingVertical: 32, backgroundColor: '#fff' },
  avatar: { width: 120, height: 120, borderRadius: 60, backgroundColor: '#eff6ff', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  cameraButton: { position: 'absolute', bottom: 16, right: '35%', backgroundColor: '#2563eb', width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 14, color: '#2563eb', fontWeight: '500' },
  card: { backgroundColor: '#fff', margin: 16, borderRadius: 16, padding: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1f2937', marginBottom: 16 },
  inputGroup: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  inputIcon: { marginRight: 12 },
  inputWrapper: { flex: 1 },
  label: { fontSize: 12, color: '#6b7280', marginBottom: 4 },
  input: { fontSize: 16, color: '#1f2937', padding: 0 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  infoLabel: { fontSize: 14, color: '#6b7280' },
  infoValue: { fontSize: 14, fontWeight: '500', color: '#1f2937' },
  saveButton: { backgroundColor: '#2563eb', margin: 16, borderRadius: 12, padding: 16, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  saveButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});