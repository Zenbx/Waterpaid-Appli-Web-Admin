import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react-native';
import { colors, spacing, borderRadius } from '../../theme/colors';
import { Button } from '../../components/Button';
import { userApi } from '../../api/client';
import { useAuthStore } from '../../store/useAuthStore';

// Assuming RefillResponse structure
interface Transaction {
    refill_id: string;
    price: number;
    volume: number;
    created_at: string;
    refill_method: string;
    status: 'SUCCEEDED' | 'PENDING' | 'FAILED'; // Adjust based on schema
}

export const HistoryScreen = () => {
    const navigation = useNavigation();
    const { user } = useAuthStore();
    const [data, setData] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user?.id) {
            userApi.getHistory(user.id)
                .then(res => setData(res.data))
                .catch(e => console.error(e))
                .finally(() => setLoading(false));
        }
    }, [user]);

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const renderItem = ({ item }: { item: Transaction }) => (
        <View style={styles.item}>
            <View style={styles.iconBox}>
                <ArrowUpRight size={20} color={colors.success} />
            </View>
            <View style={styles.itemDetails}>
                <Text style={styles.itemTitle}>Refill via {item.refill_method}</Text>
                <Text style={styles.itemDate}>{formatDate(item.created_at)}</Text>
            </View>
            <View style={styles.itemAmount}>
                <Text style={styles.amountText}>+{item.price} XAF</Text>
                <Text style={styles.volumeText}>{item.volume} m³</Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Button
                    title="←"
                    variant="ghost"
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                />
                <Text style={styles.headerTitle}>Transaction History</Text>
                <View style={{ width: 40 }} />
            </View>

            <FlatList
                data={data}
                renderItem={renderItem}
                keyExtractor={(item) => item.refill_id}
                contentContainerStyle={styles.list}
                ListEmptyComponent={<Text style={styles.empty}>No interactions yet.</Text>}
                onRefresh={() => { }}
                refreshing={loading}
            />
        </SafeAreaView>
    );
};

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
    list: {
        padding: spacing.l,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        padding: spacing.m,
        borderRadius: borderRadius.m,
        marginBottom: spacing.m,
        borderWidth: 1,
        borderColor: colors.border,
    },
    iconBox: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#F0FDF4',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: spacing.m,
    },
    itemDetails: {
        flex: 1,
    },
    itemTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text.primary,
    },
    itemDate: {
        fontSize: 12,
        color: colors.text.tertiary,
        marginTop: 2,
    },
    itemAmount: {
        alignItems: 'flex-end',
    },
    amountText: {
        fontSize: 14,
        fontWeight: '700',
        color: colors.success,
    },
    volumeText: {
        fontSize: 12,
        color: colors.text.secondary,
    },
    empty: {
        textAlign: 'center',
        color: colors.text.secondary,
        marginTop: spacing.xl,
    },
});
