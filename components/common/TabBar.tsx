import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Theme } from '@/constants/theme';

interface TabBarProps {
  state: any;
  descriptors: any;
  navigation: any;
}

const TAB_ITEMS = [
  { icon: 'home' as const, label: 'Inicio' },
  { icon: 'explore' as const, label: 'Explorar' },
  { icon: 'map' as const, label: 'Mapa' },
  { icon: 'favorite' as const, label: 'Favoritos' },
  { icon: 'settings' as const, label: 'Ajustes' },
];

export function TabBar({ state, descriptors, navigation }: TabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, 8) },
      ]}
    >
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;
        const isFab = index === 2; // Center MAP tab

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        if (isFab) {
          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              activeOpacity={0.8}
              style={styles.fabContainer}
            >
              <View style={styles.fab}>
                <MaterialIcons name="map" size={26} color="#FFFFFF" />
              </View>
            </TouchableOpacity>
          );
        }

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            activeOpacity={0.7}
            style={styles.tab}
          >
            <MaterialIcons
              name={TAB_ITEMS[index]?.icon || 'home'}
              size={24}
              color={isFocused ? Theme.colors.primary : Theme.colors.slate400}
            />
            <Text
              style={[
                styles.tabLabel,
                { color: isFocused ? Theme.colors.primary : Theme.colors.slate400 },
                isFocused && styles.tabLabelActive,
              ]}
            >
              {TAB_ITEMS[index]?.label || ''}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 8,
    alignItems: 'center',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  tabLabel: {
    fontSize: 10,
    marginTop: 2,
    fontFamily: Theme.fonts.medium,
  },
  tabLabelActive: {
    fontFamily: Theme.fonts.bold,
  },
  fabContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -32,
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Theme.colors.accentRed,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#FFFFFF',
    shadowColor: Theme.colors.accentRed,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
});
