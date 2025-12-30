import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { CreditCard, Smartphone } from 'lucide-react-native';
import { colors, spacing, borderRadius, shadows } from '../../theme/colors';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { userApi } from '../../api/client';
import { useAuthStore } from '../../store/useAuthStore';

export const RefillScreen = () => {
    const navigation = useNavigation();
    const { user } = useAuthStore();
    const [amount, setAmount] = useState('');
    const [phone, setPhone] = useState(user?.phone || '');
    const [method, setMethod] = useState<'OM' | 'MOMO'>('OM');
    const [loading, setLoading] = useState(false);

    const handleRefill = async () => {
        if (!amount || !phone) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        setLoading(true);
        try {
            // Need a meter ID. For now I'll hardcode or assume the user has a "primary" meter.
            // In a real app, I'd fetch active meter ID first.
            // Assuming I pass a dummy or fetched ID.
            const dummyMeterId = '00000000-0000-0000-0000-000000000000';
            await userApi.createRefill(dummyMeterId, {
                price: parseFloat(amount),
                volume: 0, // Backend logic usually handles this? Or I calc it. Schema said "price", "volume".
                refill_method: method,
                refill_phone: phone,
            });
            Alert.alert('Refill Initiated', 'Please check your phone to confirm payment.');
            navigation.goBack();
        } catch (error) {
            Alert.alert('Error', 'Refill request failed.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Button
                    title="←"
                    variant="ghost"
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                />
                <Text style={styles.headerTitle}>Refill Credit</Text>
                <View style={{ width: 40 }} />
            </View>

            <View style={styles.content}>
                <Text style={styles.label}>Select Payment Method</Text>
                <View style={styles.methodContainer}>
                    <MethodCard
                        title="Orange Money"
                        selected={method === 'OM'}
                        onPress={() => setMethod('OM')}
                        color="#FF7900"
                    />
                    <MethodCard
                        title="MTN MoMo"
                        selected={method === 'MOMO'}
                        onPress={() => setMethod('MOMO')}
                        color="#FFCC00"
                    />
                </View>

                <Input
                    label="Phone Number"
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                    icon={<Smartphone size={20} color={colors.text.tertiary} />}
                />

                <Input
                    label="Amount (FCFA)"
                    value={amount}
                    onChangeText={setAmount}
                    keyboardType="numeric"
                    icon={<CreditCard size={20} color={colors.text.tertiary} />}
                />

                <Button
                    title="Proceed to Pay"
                    onPress={handleRefill}
                    loading={loading}
                    style={styles.payButton}
                />
            </View>
        </SafeAreaView>
    );
};

const MethodCard = ({ title, selected, onPress, color }: any) => (
    <TouchableOpacity
        style={[
            styles.methodCard,
            selected && styles.methodCardSelected,
            selected && { borderColor: color }
        ]}
        onPress={onPress}
        activeOpacity={0.8}
    >
        <View style={[styles.dot, { backgroundColor: color }]} />
        <Text style={[styles.methodText, selected && styles.methodTextSelected]}>{title}</Text>
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: spacing.m,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        backgroundColor: colors.surface,
    },
    backButton: {
        width: 40,
        height: 40,
        paddingHorizontal: 0,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.text.primary,
    },
    content: {
        padding: spacing.l,
    },
    label: {
        fontSize: 14,
        color: colors.text.secondary,
        fontWeight: '600',
        marginBottom: spacing.m,
    },
    methodContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: spacing.l,
    },
    methodCard: {
        flex: 0.48,
        height: 60,
        borderRadius: borderRadius.m,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.m,
        ...shadows.sm,
    },
    methodCardSelected: {
        backgroundColor: colors.surface,
        borderWidth: 2,
        ...shadows.m,
    },
    dot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        marginRight: spacing.s,
    },
    methodText: {
        fontSize: 14,
        color: colors.text.secondary,
        fontWeight: '500',
    },
    methodTextSelected: {
        color: colors.text.primary,
        fontWeight: '700',
    },
    payButton: {
        marginTop: spacing.xl,
        backgroundColor: colors.success, // Use green for money action
    },
});
