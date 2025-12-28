import React from 'react';
import { TouchableOpacity, GestureResponderEvent } from 'react-native';
import * as Haptics from 'expo-haptics';

type Props = {
  children?: React.ReactNode;
  onPress?: (e: GestureResponderEvent) => void;
  accessibilityState?: { selected?: boolean };
  style?: any;
};

export const HapticTab = ({ children, onPress, accessibilityState, style }: Props) => {
  const handlePress = (e: GestureResponderEvent) => {
    Haptics.selectionAsync();
    onPress?.(e);
  };

  return (
    <TouchableOpacity accessibilityState={accessibilityState} onPress={handlePress} style={style} activeOpacity={0.8}>
      {children}
    </TouchableOpacity>
  );
};

export default HapticTab;
