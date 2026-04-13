import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Theme } from '@/constants/theme';

interface BackButtonProps {
  color?: string;
  backgroundColor?: string;
  onPress?: () => void;
}

export function BackButton({
  color = '#0f172a',
  backgroundColor = '#FFFFFF',
  onPress,
}: BackButtonProps) {
  const router = useRouter();

  return (
    <TouchableOpacity
      onPress={onPress || (() => router.back())}
      activeOpacity={0.7}
      style={[styles.button, { backgroundColor }]}
    >
      <MaterialIcons name="chevron-left" size={28} color={color} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    ...Theme.shadows.sm,
  },
});
