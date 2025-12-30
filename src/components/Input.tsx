import React, { useState } from 'react';
import { TextInput, View, Text, StyleSheet, TextInputProps } from 'react-native';
import Animated, { useAnimatedStyle, withTiming, useSharedValue } from 'react-native-reanimated';
import { colors, spacing, borderRadius } from '../theme/colors';

interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
    icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({ label, error, icon, style, onFocus, onBlur, ...props }) => {
    const [isFocused, setIsFocused] = useState(false);

    const handleFocus = (e: any) => {
        setIsFocused(true);
        onFocus?.(e);
    };

    const handleBlur = (e: any) => {
        setIsFocused(false);
        onBlur?.(e);
    };

    return (
        <View style={styles.container}>
            {label && <Text style={styles.label}>{label}</Text>}
            <View
                style={[
                    styles.inputContainer,
                    isFocused && styles.inputFocused,
                    error ? styles.inputError : null
                ]}
            >
                {icon && <View style={styles.iconContainer}>{icon}</View>}
                <TextInput
                    style={[styles.input, icon ? styles.inputWithIcon : null, style]}
                    placeholderTextColor={colors.text.tertiary}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    {...props}
                />
            </View>
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.m,
    },
    label: {
        fontSize: 13,
        color: colors.text.secondary,
        marginBottom: spacing.xs,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: borderRadius.m,
        backgroundColor: colors.surface,
        height: 52, // Taller touch target
        // Subtle inner shadow effect or flat
    },
    inputFocused: {
        borderColor: colors.accent,
        borderWidth: 1.5,
        backgroundColor: '#F8FAFC',
    },
    inputError: {
        borderColor: colors.danger,
        backgroundColor: '#FEF2F2',
    },
    iconContainer: {
        paddingLeft: spacing.m,
    },
    input: {
        flex: 1,
        paddingHorizontal: spacing.m,
        color: colors.text.primary,
        fontSize: 16,
        height: '100%',
    },
    inputWithIcon: {
        paddingLeft: spacing.s,
    },
    errorText: {
        fontSize: 12,
        color: colors.danger,
        marginTop: spacing.xs,
    },
});
