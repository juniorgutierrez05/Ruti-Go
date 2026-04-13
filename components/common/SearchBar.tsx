import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Theme } from '@/constants/theme';

interface SearchBarProps {
  placeholder?: string;
  onPress?: () => void;
}

export function SearchBar({ placeholder = 'Buscar destinos, rutas...', onPress }: SearchBarProps) {
  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={styles.container}>
      <MaterialIcons name="search" size={22} color={Theme.colors.slate400} />
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={Theme.colors.slate400}
        style={styles.input}
        editable={false}
        pointerEvents="none"
      />
      <TouchableOpacity style={styles.filterBtn}>
        <MaterialIcons name="tune" size={20} color={Theme.colors.primary} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    height: 56,
    borderRadius: 16,
    paddingHorizontal: 16,
    gap: 8,
    ...Theme.shadows.xl,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: Theme.fonts.medium,
    color: '#0f172a',
  },
  filterBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(53,158,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
