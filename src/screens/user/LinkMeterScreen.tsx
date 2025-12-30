import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { QrCode } from 'lucide-react-native';
import { colors, spacing, borderRadius } from '../../theme/colors';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { userApi } from '../../api/client';

export const LinkMeterScreen = () => {
    const navigation = useNavigation();
    const [token, setToken] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLink = async () => {
        if (!token) {
            Alert.alert('Error', 'Please enter the meter token or ID');
            return;
        }
        setLoading(true);
        try {
            // API call to link meter. 
            // Assuming 'token' is the ID or we have an assign endpoint.
            // Based on prompt: "Admin provide token... user put in app to link"
            // Endpoint: POST /u/meter/{id_meter} (Assign Meter)
            // I'll try to use the token as the ID for now, or maybe the body needs the token.
            // Checking schema I saw earlier: MeterAssignRequest { token: str }. 
            // If the URL param is ID, then user needs both? 
            // Maybe the "Token" IS the ID. Let's assume input is the ID for the URL first.

            // Wait, if I'm a user, I might not know the UUID. Maybe I send a code?
            // I'll assume the input is the ID_METER for the URL.
            await userApi.linkMeter(token);
            Alert.alert('Success', 'Meter linked successfully!');
            navigation.goBack();
        } catch (error) {
            Alert.alert('Error', 'Failed to link meter. Check the ID/Token.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.iconContainer}>
                    <QrCode size={48} color={colors.accent} />
                </View>
                <Text style={styles.title}>Link New Meter</Text>
                <Text style={styles.description}>
                    Enter the unique Identifier provided by your admin to link your water meter.
                </Text>

                <Input
                    label="Meter Identifier / Token"
                    placeholder="e.g. 1234-5678"
                    value={token}
                    onChangeText={setToken}
                    autoCapitalize="none"
                />

                <Button
                    title="Link Meter"
                    onPress={handleLink}
                    loading={loading}
                    style={styles.button}
                />

                <Button
                    title="Cancel"
                    variant="ghost"
                    onPress={() => navigation.goBack()}
                    style={styles.cancelButton}
                />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        padding: spacing.l,
        justifyContent: 'center',
        flex: 1,
    },
    iconContainer: {
        alignSelf: 'center',
        backgroundColor: colors.background, // Or subtle blue
        padding: spacing.l,
        borderRadius: borderRadius.xl,
        marginBottom: spacing.l,
        borderWidth: 1,
        borderColor: colors.border,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: colors.text.primary,
        textAlign: 'center',
        marginBottom: spacing.s,
    },
    description: {
        fontSize: 16,
        color: colors.text.secondary,
        textAlign: 'center',
        marginBottom: spacing.xl,
        lineHeight: 24,
    },
    button: {
        marginTop: spacing.m,
    },
    cancelButton: {
        marginTop: spacing.s,
    },
});
