import React from 'react';
import { View } from 'react-native';
import { Home, Send, Bell } from 'lucide-react-native';

type Props = {
  name?: string;
  size?: number;
  color?: string;
};

export const IconSymbol = ({ name, size = 24, color = '#000' }: Props) => {
  const key = (name || '').toLowerCase();

  if (key.includes('house') || key.includes('home')) return <Home size={size} color={color} />;
  if (key.includes('paper') || key.includes('plane') || key.includes('send')) return <Send size={size} color={color} />;

  return <Bell size={size} color={color} />;
};

export default IconSymbol;
