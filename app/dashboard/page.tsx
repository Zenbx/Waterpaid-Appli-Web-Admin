'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
    Box, Card, CardContent, Container, Grid, Typography, Skeleton, Button, Stack,
    LinearProgress, Paper, Drawer, List, ListItemButton, ListItemIcon, ListItemText,
    Divider, IconButton, Toolbar, AppBar
} from '@mui/material';

// Icons
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import SpeedIcon from '@mui/icons-material/Speed';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import AssessmentIcon from '@mui/icons-material/Assessment';
import MenuIcon from '@mui/icons-material/Menu';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/LogoutOutlined';
import RefreshIcon from '@mui/icons-material/Refresh';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';

import { getDashboardStats } from '@/app/services/dashboardService';
import { DashboardStats } from '@/app/types';

const DRAWER_WIDTH = 240;
const GA_BLUE = '#1a73e8';
const GA_GRAY = '#5f6368';
const GA_BORDER = '#e0e0e0';

// ============================================================================
// METRIC CARD - GOOGLE ANALYTICS STYLE
// ============================================================================

function MetricCard({ title, value, change, changePercent, icon: Icon }: any) {
    const isPositive = changePercent >= 0;
    
    return (
        <Card 
            elevation={0}
            sx={{ 
                border: `1px solid ${GA_BORDER}`,
                borderRadius: 2,
                height: '100%',
                transition: 'all 0.2s',
                '&:hover': {
                    boxShadow: '0 1px 3px rgba(0,0,0,0.08)'
                }
            }}
        >
            <CardContent sx={{ p: 2.5 }}>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                    <Icon sx={{ fontSize: 18, color: GA_GRAY }} />
                    <Typography variant="body2" color={GA_GRAY} fontWeight={500}>
                        {title}
                    </Typography>
                </Stack>
                
                <Typography variant="h4" sx={{ fontWeight: 400, mb: 1, color: '#202124' }}>
                    {value}
                </Typography>
                
                <Stack direction="row" alignItems="center" spacing={0.5}>
                    {isPositive ? (
                        <TrendingUpIcon sx={{ fontSize: 16, color: '#1e8e3e' }} />
                    ) : (
                        <TrendingDownIcon sx={{ fontSize: 16, color: '#d93025' }} />
                    )}
                    <Typography 
                        variant="body2" 
                        sx={{ 
                            color: isPositive ? '#1e8e3e' : '#d93025',
                            fontWeight: 500
                        }}
                    >
                        {Math.abs(changePercent)}%
                    </Typography>
                    <Typography variant="body2" color={GA_GRAY}>
                        ({change})
                    </Typography>
                </Stack>
            </CardContent>
        </Card>
    );
}

// ============================================================================
// MAIN DASHBOARD
// ============================================================================

export default function Dashboard() {
    const router = useRouter();
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [mobileOpen, setMobileOpen] = useState(false);

    const fetchDashboardData = async () => {
        try {
            setIsLoading(true);
            setError('');
            const admin_json = localStorage.getItem('waterpaid_admin_user');
            const userId = admin_json ? JSON.parse(admin_json).user_id : 'demo_id_123';
            const dashboard_stats = await getDashboardStats(userId);
            setStats(dashboard_stats);
        } catch (err) {
            console.error(err);
            setError('Impossible de charger les données.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const menuItems = [
        { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
        { text: 'Utilisateurs', icon: <PeopleAltIcon />, path: '/handleusers' },
        { text: 'Compteurs', icon: <SpeedIcon />, path: '/handlemeters' },
        { text: 'Rapports', icon: <AssessmentIcon />, path: '/reports' },
    ];

    const drawer = (
        <Box>
            <Toolbar sx={{ borderBottom: `1px solid ${GA_BORDER}`, py: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 500, color: '#202124', fontSize: 18 }}>
                    WaterPaid Admin
                </Typography>
            </Toolbar>
            <List sx={{ pt: 2, px: 1 }}>
                {menuItems.map((item) => (
                    <ListItemButton
                        key={item.text}
                        onClick={() => router.push(item.path)}
                        sx={{
                            mb: 0.5,
                            borderRadius: 1,
                            py: 1.2,
                            '&:hover': { bgcolor: '#f1f3f4' },
                            '&.Mui-selected': {
                                bgcolor: '#e8f0fe',
                                color: GA_BLUE,
                                '&:hover': { bgcolor: '#e8f0fe' },
                                '& .MuiListItemIcon-root': { color: GA_BLUE }
                            }
                        }}
                        selected={item.path === '/dashboard'}
                    >
                        <ListItemIcon sx={{ minWidth: 40, color: GA_GRAY }}>
                            {item.icon}
                        </ListItemIcon>
                        <ListItemText 
                            primary={item.text}
                            primaryTypographyProps={{ fontSize: 14, fontWeight: 500 }}
                        />
                    </ListItemButton>
                ))}
            </List>
            <Divider sx={{ my: 2 }} />
            <List sx={{ px: 1 }}>
                <ListItemButton sx={{ borderRadius: 1, py: 1.2, '&:hover': { bgcolor: '#f1f3f4' } }}>
                    <ListItemIcon sx={{ minWidth: 40, color: GA_GRAY }}>
                        <SettingsIcon />
                    </ListItemIcon>
                    <ListItemText 
                        primary="Paramètres"
                        primaryTypographyProps={{ fontSize: 14, fontWeight: 500 }}
                    />
                </ListItemButton>
                <ListItemButton 
                    onClick={() => router.push('/login')}
                    sx={{ borderRadius: 1, py: 1.2, '&:hover': { bgcolor: '#f1f3f4' } }}
                >
                    <ListItemIcon sx={{ minWidth: 40, color: GA_GRAY }}>
                        <LogoutIcon />
                    </ListItemIcon>
                    <ListItemText 
                        primary="Déconnexion"
                        primaryTypographyProps={{ fontSize: 14, fontWeight: 500 }}
                    />
                </ListItemButton>
            </List>
        </Box>
    );

    if (isLoading) {
        return (
            <Box sx={{ display: 'flex', bgcolor: '#fff', minHeight: '100vh' }}>
                <Drawer 
                    variant="permanent" 
                    sx={{ 
                        width: DRAWER_WIDTH, 
                        flexShrink: 0, 
                        '& .MuiDrawer-paper': { 
                            width: DRAWER_WIDTH, 
                            boxSizing: 'border-box', 
                            border: 'none', 
                            borderRight: `1px solid ${GA_BORDER}` 
                        } 
                    }}
                >
                    {drawer}
                </Drawer>
                <Box sx={{ flexGrow: 1, p: 3 }}>
                    <Skeleton variant="rectangular" height={50} sx={{ mb: 3 }} />
                    <Grid container spacing={3}>
                        {[1,2,3,4].map(i => (
                            <Grid item xs={12} sm={6} md={3} key={i}>
                                <Skeleton variant="rectangular" height={140} />
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            </Box>
        );
    }

    if (error) return (
        <Box sx={{ p: 3 }}>
            <Typography color="error">{error}</Typography>
        </Box>
    );
    
    if (!stats) return null;

    return (
        <Box sx={{ display: 'flex', bgcolor: '#fff', minHeight: '100vh' }}>
            
            {/* SIDEBAR - Desktop */}
            <Drawer
                variant="permanent"
                sx={{
                    display: { xs: 'none', md: 'block' },
                    width: DRAWER_WIDTH,
                    flexShrink: 0,
                    '& .MuiDrawer-paper': {
                        width: DRAWER_WIDTH,
                        boxSizing: 'border-box',
                        border: 'none',
                        borderRight: `1px solid ${GA_BORDER}`
                    }
                }}
            >
                {drawer}
            </Drawer>

            {/* SIDEBAR - Mobile */}
            <Drawer
                variant="temporary"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                ModalProps={{ keepMounted: true }}
                sx={{
                    display: { xs: 'block', md: 'none' },
                    '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box' }
                }}
            >
                {drawer}
            </Drawer>

            {/* MAIN CONTENT */}
            <Box component="main" sx={{ flexGrow: 1, bgcolor: '#fff' }}>
                
                {/* TOP BAR */}
                <Paper 
                    elevation={0} 
                    sx={{ 
                        borderBottom: `1px solid ${GA_BORDER}`,
                        px: 3,
                        py: 2,
                        bgcolor: '#fff'
                    }}
                >
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Stack direction="row" alignItems="center" spacing={2}>
                            <IconButton
                                onClick={handleDrawerToggle}
                                sx={{ display: { md: 'none' }, mr: 1 }}
                            >
                                <MenuIcon />
                            </IconButton>
                            <Typography variant="h5" sx={{ fontWeight: 400, color: '#202124' }}>
                                Vue d'ensemble
                            </Typography>
                        </Stack>
                        <Stack direction="row" spacing={2}>
                            <Button
                                variant="outlined"
                                startIcon={<AssessmentIcon />}
                                onClick={() => router.push('/reports')}
                                sx={{
                                    textTransform: 'none',
                                    borderColor: GA_BORDER,
                                    color: GA_GRAY,
                                    fontWeight: 500,
                                    px: 2,
                                    '&:hover': {
                                        borderColor: GA_BLUE,
                                        color: GA_BLUE,
                                        bgcolor: '#f8f9fa'
                                    }
                                }}
                            >
                                Générer un rapport
                            </Button>
                            <Button
                                variant="text"
                                startIcon={<RefreshIcon />}
                                onClick={fetchDashboardData}
                                sx={{
                                    textTransform: 'none',
                                    color: GA_GRAY,
                                    fontWeight: 500,
                                    px: 2,
                                    '&:hover': { bgcolor: '#f8f9fa' }
                                }}
                            >
                                Actualiser
                            </Button>
                        </Stack>
                    </Stack>
                </Paper>

                <Container maxWidth={false} sx={{ p: 3 }}>
                    
                    {/* DATE INFO */}
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                        <Typography variant="body2" color={GA_GRAY} sx={{ fontSize: 13 }}>
                            Dernière mise à jour : {new Date(stats.last_updated).toLocaleString('fr-FR')}
                        </Typography>
                    </Stack>

                    {/* METRICS CARDS */}
                    <Grid container spacing={3} sx={{ mb: 4 }}>
                        <Grid item xs={12} sm={6} md={3}>
                            <MetricCard 
                                title="Utilisateurs"
                                value={stats.total_users.toLocaleString()}
                                change={`+${stats.new_users_this_month}`}
                                changePercent={12.5}
                                icon={PeopleAltIcon}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <MetricCard 
                                title="Compteurs Actifs"
                                value={stats.active_meters.toLocaleString()}
                                change={`${stats.total_meters - stats.active_meters}`}
                                changePercent={8.2}
                                icon={SpeedIcon}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <MetricCard 
                                title="Revenus (CFA)"
                                value={stats.total_revenue.toLocaleString('fr-FR')}
                                change="+15,420"
                                changePercent={15.3}
                                icon={MonetizationOnIcon}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <MetricCard 
                                title="Stock Disponible"
                                value={stats.unattributed_meters.toLocaleString()}
                                change="-5"
                                changePercent={-3.2}
                                icon={SpeedIcon}
                            />
                        </Grid>
                    </Grid>

                    {/* MAIN CONTENT GRID */}
                    <Grid container spacing={3}>
                        
                        {/* METER STATUS CHART */}
                        <Grid item xs={12} md={8}>
                            <Card 
                                elevation={0}
                                sx={{ 
                                    border: `1px solid ${GA_BORDER}`,
                                    borderRadius: 2
                                }}
                            >
                                <CardContent sx={{ p: 3 }}>
                                    <Typography variant="h6" sx={{ fontSize: 16, fontWeight: 400, mb: 3, color: '#202124' }}>
                                        État des compteurs
                                    </Typography>
                                    
                                    <Stack spacing={3}>
                                        {Object.entries(stats.meters_by_state)
                                            .sort(([, a], [, b]) => b - a)
                                            .map(([state, count]) => {
                                            const percentage = stats.total_meters > 0 ? (count / stats.total_meters) * 100 : 0;
                                            
                                            return (
                                                <Box key={state}>
                                                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                                                        <Typography variant="body2" sx={{ textTransform: 'capitalize', color: '#202124', fontWeight: 400 }}>
                                                            {state}
                                                        </Typography>
                                                        <Typography variant="body2" color={GA_GRAY}>
                                                            {count} ({percentage.toFixed(1)}%)
                                                        </Typography>
                                                    </Stack>
                                                    <LinearProgress 
                                                        variant="determinate" 
                                                        value={percentage}
                                                        sx={{ 
                                                            height: 8,
                                                            borderRadius: 1,
                                                            bgcolor: '#f1f3f4',
                                                            '& .MuiLinearProgress-bar': {
                                                                bgcolor: GA_BLUE,
                                                                borderRadius: 1
                                                            }
                                                        }} 
                                                    />
                                                </Box>
                                            );
                                        })}
                                    </Stack>
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* QUICK STATS */}
                        <Grid item xs={12} md={4}>
                            <Card 
                                elevation={0}
                                sx={{ 
                                    border: `1px solid ${GA_BORDER}`,
                                    borderRadius: 2,
                                    height: '100%'
                                }}
                            >
                                <CardContent sx={{ p: 3 }}>
                                    <Typography variant="h6" sx={{ fontSize: 16, fontWeight: 400, mb: 3, color: '#202124' }}>
                                        Statistiques rapides
                                    </Typography>
                                    
                                    <Stack spacing={2.5}>
                                        <Box>
                                            <Typography variant="body2" color={GA_GRAY} sx={{ mb: 0.5, fontSize: 13 }}>
                                                Nouveaux ce mois
                                            </Typography>
                                            <Typography variant="h5" sx={{ fontWeight: 400, color: '#202124' }}>
                                                {stats.new_users_this_month}
                                            </Typography>
                                        </Box>
                                        
                                        <Divider />
                                        
                                        <Box>
                                            <Typography variant="body2" color={GA_GRAY} sx={{ mb: 0.5, fontSize: 13 }}>
                                                Total compteurs
                                            </Typography>
                                            <Typography variant="h5" sx={{ fontWeight: 400, color: '#202124' }}>
                                                {stats.total_meters}
                                            </Typography>
                                        </Box>
                                        
                                        <Divider />
                                        
                                        <Box>
                                            <Typography variant="body2" color={GA_GRAY} sx={{ mb: 0.5, fontSize: 13 }}>
                                                Revenus totaux
                                            </Typography>
                                            <Typography variant="h5" sx={{ fontWeight: 400, color: '#202124' }}>
                                                {stats.total_revenue.toLocaleString()} CFA
                                            </Typography>
                                        </Box>
                                        
                                        {stats.pending_issues_count > 0 && (
                                            <>
                                                <Divider />
                                                <Box sx={{ bgcolor: '#fef7e0', p: 2, borderRadius: 1, border: `1px solid #fbbc04` }}>
                                                    <Typography variant="body2" sx={{ color: '#ea8600', fontWeight: 500, fontSize: 13 }}>
                                                        ⚠ {stats.pending_issues_count} problèmes en attente
                                                    </Typography>
                                                </Box>
                                            </>
                                        )}
                                    </Stack>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </Container>
            </Box>
        </Box>
    );
}