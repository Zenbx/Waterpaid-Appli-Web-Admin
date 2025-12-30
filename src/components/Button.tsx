import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, TouchableOpacityProps, View } from 'react-native';
import { colors, borderRadius, spacing, shadows } from '../theme/colors';

interface ButtonProps extends TouchableOpacityProps {
    title: string;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost'; // Added ghost for subtle links
    loading?: boolean;
    icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ title, variant = 'primary', loading, style, disabled, icon, ...props }) => {
    const getBackgroundColor = () => {
        if (disabled) return colors.text.tertiary;
        if (variant === 'primary') return colors.primary;
        if (variant === 'secondary') return colors.surface;
        if (variant === 'ghost') return 'transparent';
        return 'transparent';
    };

    const getTextColor = () => {
        if (disabled) return colors.surface;
        if (variant === 'primary') return colors.text.inverted;
        if (variant === 'secondary') return colors.text.primary;
        if (variant === 'ghost') return colors.text.secondary;
        return colors.primary;
    };

    const getBorder = () => {
        if (variant === 'outline') return { borderWidth: 1, borderColor: colors.border };
        if (variant === 'secondary') return { borderWidth: 1, borderColor: colors.border };
        return {};
    };

    const getShadow = () => {
        if (variant === 'primary' && !disabled) return shadows.m;
        if (variant === 'secondary' && !disabled) return shadows.sm;
        return {};
    };

    return (
        <TouchableOpacity
            style={[
                styles.button,
                { backgroundColor: getBackgroundColor() },
                getBorder(),
                getShadow(),
                style,
            ]}
            disabled={disabled || loading}
            activeOpacity={0.8}
            {...props}
        >
            {loading ? (
                <ActivityIndicator color={variant === 'outline' ? colors.primary : colors.white} />
            ) : props.children ? (
                props.children
            ) : (
                <View style={styles.content}>
                    {icon && <View style={styles.icon}>{icon}</View>}
                    <Text style={[styles.text, { color: getTextColor() }]}>{title}</Text>
                </View>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        height: 52,
        borderRadius: borderRadius.m,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: spacing.l,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    icon: {
        marginRight: spacing.s,
    },
    text: {
        fontSize: 16,
        fontWeight: '600',
        letterSpacing: 0.3,
    },
});
