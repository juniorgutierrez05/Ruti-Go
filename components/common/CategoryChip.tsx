import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Theme } from '@/constants/theme';

interface CategoryChipProps {
  label: string;
  icon?: string;
  active?: boolean;
  color?: string;
  onPress?: () => void;
}

export function CategoryChip({
  label,
  icon,
  active = false,
  color = Theme.colors.primary,
  onPress,
}: CategoryChipProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[
        styles.chip,
        active
          ? { backgroundColor: color }
          : { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#e2e8f0' },
      ]}
    >
      {icon && (
        <MaterialIcons
          name={icon as any}
          size={16}
          color={active ? '#FFFFFF' : color}
          style={{ marginRight: 4 }}
        />
      )}
      <Text
        style={[
          styles.label,
          { color: active ? '#FFFFFF' : '#334155' },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 9999,
    marginRight: 8,
  },
  label: {
    fontSize: 13,
    fontFamily: Theme.fonts.semiBold,
  },
});
