import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { User, Phone, Lock } from 'lucide-react-native';
import { colors, spacing } from '../../theme/colors';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { useAuthStore } from '../../store/useAuthStore';

export const SignupScreen = () => {
    const navigation = useNavigation<any>();
    const { signup, isLoading } = useAuthStore();
    const [phone, setPhone] = useState('');
    const [pseudo, setPseudo] = useState('');
    const [password, setPassword] = useState('');

    const handleSignup = async () => {
        if (!phone || !pseudo || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        try {
            await signup(phone, pseudo, password);
            Alert.alert('Success', 'Account created! Please sign in.');
            navigation.navigate('Login');
        } catch (error) {
            Alert.alert('Signup Failed', 'Please try again');
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Create Account</Text>
                <Text style={styles.subtitle}>Sign up to get started</Text>
            </View>

            <View style={styles.form}>
                <Input
                    label="Phone Number"
                    placeholder="Enter your phone number"
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                    icon={<Phone size={20} color={colors.text.tertiary} />}
                />
                <Input
                    label="Pseudo"
                    placeholder="Choose a username"
                    value={pseudo}
                    onChangeText={setPseudo}
                    icon={<User size={20} color={colors.text.tertiary} />}
                />
                <Input
                    label="Password"
                    placeholder="Create a password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    icon={<Lock size={20} color={colors.text.tertiary} />}
                />

                <Button
                    title="Sign Up"
                    onPress={handleSignup}
                    loading={isLoading}
                    style={styles.button}
                />

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Already have an account? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                        <Text style={styles.link}>Sign In</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        paddingVertical: spacing.xl,
        paddingHorizontal: spacing.l,
        marginTop: spacing.l,
    },
    title: {
        fontSize: 32,
        fontWeight: '700',
        color: colors.text.primary,
        letterSpacing: -1,
    },
    subtitle: {
        fontSize: 18,
        color: colors.text.secondary,
        marginTop: spacing.xs,
    },
    form: {
        flex: 1,
        backgroundColor: 'transparent',
        padding: spacing.l,
    },
    button: {
        marginTop: spacing.xl,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: spacing.xl,
    },
    footerText: {
        color: colors.text.tertiary,
        fontSize: 14,
    },
    link: {
        color: colors.primary,
        fontWeight: '600',
        fontSize: 14,
    },
});
