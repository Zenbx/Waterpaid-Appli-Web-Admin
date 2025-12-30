import React from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { LogOut, History, Droplet, Zap, ArrowUpRight, TrendingUp, Activity } from 'lucide-react-native';
import { colors, spacing, borderRadius, shadows } from '../../theme/colors';
import { Button } from '../../components/Button';
import { WaterLevel } from '../../components/WaterLevel';
import { useAuthStore } from '../../store/useAuthStore';
import { userApi } from '../../api/client';

export const DashboardScreen = () => {
    const navigation = useNavigation<any>();
    const { logout, user } = useAuthStore();
    const [refreshing, setRefreshing] = React.useState(false);
    const [dashboardData, setDashboardData] = React.useState<any>(null);

    // Initial Loading
    React.useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        if (user?.id) {
            try {
                const res = await userApi.getDashboard(user.id);
                setDashboardData(res.data);
            } catch (e) {
                console.error(e);
            }
        }
    };

    const onRefresh = React.useCallback(async () => {
        setRefreshing(true);
        await fetchData();
        setRefreshing(false);
    }, [user]);

    const balance = 1500; // Mocked
    const maxBalance = 5000;
    const percentage = Math.min((balance / maxBalance) * 100, 100);

    // Conversion: 500 FCFA = 1000 Litres => 1 FCFA = 2 Litres
    const calculateVolume = (amount: number) => {
        return amount * 2;
    };

    const volume = calculateVolume(balance);

    const recentRefills = dashboardData?.recent_refills || [];
    const totalSpent = dashboardData?.total_spent || 0;
    const activeMeters = dashboardData?.active_meters || 0;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>Welcome back,</Text>
                    <Text style={styles.username}>{user?.pseudo || 'User'}</Text>
                </View>
                <View style={styles.headerRight}>
                    {/* Maybe a notification icon here later */}
                </View>
            </View>

            <ScrollView
                contentContainerStyle={styles.content}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            >
                {/* Main Water Card */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Current Water Level</Text>
                    <View style={styles.waterContainer}>
                        <WaterLevel percentage={percentage} width={100} height={160} />
                        <View style={styles.infoContainer}>
                            <Text style={styles.amountLabel}>Available Volume</Text>
                            <Text style={styles.amount}>{volume.toLocaleString()} L</Text>
                            <Text style={styles.secondaryAmount}>Credit: {balance.toLocaleString()} FCFA</Text>

                            <View style={[styles.statusRow, { marginTop: spacing.m }]}>
                                <Text style={styles.statusLabel}>Meter Status:</Text>
                                <Text style={[styles.statusValue, { color: colors.success }]}>Active</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Quick Stats */}
                <View style={styles.statsRow}>
                    <View style={styles.statCard}>
                        <View style={styles.statIcon}>
                            <TrendingUp size={20} color={colors.primary} />
                        </View>
                        <View>
                            <Text style={styles.statLabel}>Total Spent</Text>
                            <Text style={styles.statValue}>{totalSpent} XAF</Text>
                        </View>
                    </View>
                    <View style={styles.statCard}>
                        <View style={styles.statIcon}>
                            <Activity size={20} color={colors.accent} />
                        </View>
                        <View>
                            <Text style={styles.statLabel}>Active Meters</Text>
                            <Text style={styles.statValue}>{activeMeters}</Text>
                        </View>
                    </View>
                </View>

                {/* Quick Actions */}
                <Text style={styles.sectionTitle}>Quick Actions</Text>
                <View style={styles.actionsGrid}>
                    <ActionCard
                        icon={<Zap size={24} color={colors.accent} />}
                        title="Refill"
                        onPress={() => navigation.navigate('Refill')}
                    />
                    <ActionCard
                        icon={<History size={24} color={colors.accent} />}
                        title="History"
                        onPress={() => navigation.navigate('History')}
                    />
                    <ActionCard
                        icon={<Droplet size={24} color={colors.accent} />}
                        title="Link Meter"
                        onPress={() => navigation.navigate('LinkMeter')}
                    />
                </View>

                {/* Recent Activity */}
                <View style={styles.recentHeader}>
                    <Text style={styles.sectionTitle}>Recent Activity</Text>
                    <Button title="View All" variant="ghost" onPress={() => navigation.navigate('History')} style={{ height: 30, paddingHorizontal: 0 }} />
                </View>

                {recentRefills.length > 0 ? (
                    recentRefills.slice(0, 3).map((item: any) => (
                        <View key={item.refill_id} style={styles.recentItem}>
                            <View style={styles.iconBox}>
                                <ArrowUpRight size={20} color={colors.success} />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.recentTitle}>Refill via {item.refill_method}</Text>
                                <Text style={styles.recentDate}>{new Date(item.created_at).toLocaleDateString()}</Text>
                            </View>
                            <Text style={styles.recentAmount}>+{item.price} XAF</Text>
                        </View>
                    ))
                ) : (
                    <Text style={styles.emptyText}>No recent activities.</Text>
                )}

                <View style={{ height: 20 }} />
            </ScrollView>
        </SafeAreaView>
    );
};

const ActionCard = ({ icon, title, onPress }: { icon: React.ReactNode, title: string, onPress: () => void }) => (
    <View style={styles.actionCardContainer}>
        <Button
            title=""
            variant="secondary"
            style={styles.actionCard}
            onPress={onPress}
        >
            <View style={styles.actionContent}>
                {icon}
                <Text style={styles.actionText}>{title}</Text>
            </View>
        </Button>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: spacing.l,
        backgroundColor: colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    headerRight: {
        flexDirection: 'row',
    },
    greeting: {
        fontSize: 14,
        color: colors.text.secondary,
        fontWeight: '500',
    },
    username: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.primary,
        letterSpacing: -0.5,
    },
    content: {
        padding: spacing.l,
    },
    card: {
        backgroundColor: colors.surface,
        borderRadius: borderRadius.l,
        padding: spacing.l,
        marginBottom: spacing.l,
        ...shadows.sm,
        borderWidth: 1,
        borderColor: colors.border,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: spacing.l,
        color: colors.primary,
    },
    waterContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
    },
    infoContainer: {
        paddingLeft: spacing.m,
        justifyContent: 'center',
    },
    amount: {
        fontSize: 28,
        fontWeight: '800',
        color: colors.primary,
        letterSpacing: -1,
    },
    secondaryAmount: {
        fontSize: 14,
        color: colors.text.secondary,
        marginTop: 4,
        fontWeight: '500',
    },
    amountLabel: {
        fontSize: 12,
        color: colors.text.secondary,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F0FDF4',
        paddingHorizontal: spacing.m,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.round,
        alignSelf: 'flex-start',
    },
    statusLabel: {
        fontSize: 12,
        color: colors.success,
        marginRight: spacing.xs,
        fontWeight: '600',
    },
    statusValue: {
        fontSize: 12,
        fontWeight: '700',
    },
    // Stats
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: spacing.xl,
    },
    statCard: {
        flex: 0.48,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        padding: spacing.m,
        borderRadius: borderRadius.m,
        borderWidth: 1,
        borderColor: colors.border,
        ...shadows.sm,
    },
    statIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: colors.background,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: spacing.s,
    },
    statLabel: {
        fontSize: 12,
        color: colors.text.secondary,
    },
    statValue: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.text.primary,
    },
    // Quick Actions
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text.secondary,
        marginBottom: spacing.m,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    actionsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: spacing.xl,
    },
    actionCardContainer: {
        width: '31%',
    },
    actionCard: {
        height: 100,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        paddingHorizontal: 0,
    },
    actionContent: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    actionText: {
        marginTop: spacing.s,
        fontSize: 12, // slightly smaller
        fontWeight: '600',
        color: colors.text.primary,
    },
    // Recent Activity
    recentHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.s,
    },
    recentItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        padding: spacing.m,
        borderRadius: borderRadius.m,
        marginBottom: spacing.s,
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
    recentTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text.primary,
    },
    recentDate: {
        fontSize: 12,
        color: colors.text.tertiary,
    },
    recentAmount: {
        fontSize: 14,
        fontWeight: '700',
        color: colors.success,
    },
    emptyText: {
        color: colors.text.tertiary,
        fontStyle: 'italic',
        marginTop: spacing.s,
    },
});
