import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, Rect } from 'react-native-svg';
import Animated, {
    useSharedValue,
    useAnimatedProps,
    withRepeat,
    withTiming,
    Easing,
    interpolate
} from 'react-native-reanimated';
import { colors } from '../theme/colors';

const AnimatedPath = Animated.createAnimatedComponent(Path);

interface WaterLevelProps {
    percentage: number; // 0 to 100
    width: number;
    height: number;
}

export const WaterLevel: React.FC<WaterLevelProps> = ({ percentage, width, height }) => {
    const waveAnim = useSharedValue(0);
    const levelAnim = useSharedValue(0);

    useEffect(() => {
        // Wave animation
        waveAnim.value = withRepeat(
            withTiming(1, { duration: 1500, easing: Easing.linear }),
            -1,
            false
        );
        // Level animation (smooth transition when percentage changes)
        levelAnim.value = withTiming(percentage, { duration: 1000 });
    }, [percentage]);

    const animatedProps = useAnimatedProps(() => {
        const fillHeight = interpolate(levelAnim.value, [0, 100], [height, 0]);
        const waveHeight = 10;
        const y = fillHeight;
        const xOffset = -width * waveAnim.value;

        return {
            d: `
        M ${xOffset} ${y} 
        Q ${xOffset + width * 0.25} ${y - waveHeight} ${xOffset + width * 0.5} ${y} 
        T ${xOffset + width} ${y}
        T ${xOffset + width * 1.5} ${y}
        T ${xOffset + width * 2} ${y}
        V ${height} 
        H ${xOffset} 
        Z
      `,
        };
    });

    return (
        <View style={[styles.container, { width, height }]}>
            <View style={[styles.cylinder, { width, height }]}>
                <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
                    <Defs>
                        <LinearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                            <Stop offset="0" stopColor={colors.water.foam} stopOpacity="0.8" />
                            <Stop offset="1" stopColor={colors.water.base} stopOpacity="1" />
                        </LinearGradient>
                    </Defs>
                    <Rect x="0" y="0" width={width} height={height} fill="#F1F5F9" /> {/* Slate 100 bg */}

                    <AnimatedPath
                        animatedProps={animatedProps}
                        fill="url(#waterGrad)"
                    />

                    {/* Glass Reflection/Shine overlay */}
                    <Rect x="0" y="0" width={width} height={height} fill="none" stroke={colors.border} strokeWidth="2" />
                </Svg>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    cylinder: {
        borderRadius: 8,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: '#fff',
        shadowColor: colors.primary, // Using primary (slate) for shadow
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
});
