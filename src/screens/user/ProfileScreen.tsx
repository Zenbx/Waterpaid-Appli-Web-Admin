import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Smartphone, LogOut, Save } from 'lucide-react-native';
import { colors, spacing, borderRadius } from '../../theme/colors';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { useAuthStore } from '../../store/useAuthStore';

export const ProfileScreen = () => {
    const { user, logout } = useAuthStore();
    const [pseudo, setPseudo] = useState(user?.pseudo || '');
    const [phone, setPhone] = useState(user?.phone || '');

    // Placeholder for update logic
    const handleUpdate = () => {
        Alert.alert('Info', 'Profile update API not yet connected.');
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{user?.pseudo?.charAt(0).toUpperCase() || 'U'}</Text>
                </View>
                <Text style={styles.title}>My Account</Text>
                <Text style={styles.subtitle}>{user?.phone}</Text>
            </View>

            <ScrollView style={styles.content}>
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Personal Info</Text>
                    <Input
                        label="Pseudo"
                        value={pseudo}
                        onChangeText={setPseudo}
                        icon={<User size={20} color={colors.text.tertiary} />}
                    />
                    <Input
                        label="Phone Number"
                        value={phone}
                        onChangeText={setPhone}
                        editable={false} // Often phone is unique/fixed
                        icon={<Smartphone size={20} color={colors.text.tertiary} />}
                    />

                    <Button
                        title="Updates Changes"
                        onPress={handleUpdate}
                        style={styles.updateButton}
                        icon={<Save size={20} color={colors.text.inverted} />}
                    />
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Account Actions</Text>
                    <Button
                        title="Logout"
                        variant="outline"
                        onPress={logout}
                        icon={<LogOut size={20} color={colors.primary} />}
                        style={{ borderColor: colors.danger }}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        alignItems: 'center',
        padding: spacing.xl,
        backgroundColor: colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.m,
    },
    avatarText: {
        fontSize: 32,
        fontWeight: '700',
        color: colors.text.inverted,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: colors.text.primary,
    },
    subtitle: {
        fontSize: 16,
        color: colors.text.secondary,
        marginTop: spacing.xs,
    },
    content: {
        flex: 1,
        padding: spacing.l,
    },
    section: {
        marginBottom: spacing.xl,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.text.primary,
        marginBottom: spacing.m,
    },
    updateButton: {
        marginTop: spacing.s,
    },
});
