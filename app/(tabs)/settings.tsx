import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Theme } from '@/constants/theme';
import { mockUser } from '@/data/mock';

interface SettingsItem {
  icon: string;
  color: string;
  label: string;
  value?: string;
  subtitle?: string;
}

const accountItems: SettingsItem[] = [
  { icon: 'person', color: Theme.colors.primary, label: 'Editar Perfil' },
  { icon: 'notifications', color: Theme.colors.accentRed, label: 'Notificaciones', value: 'Activadas' },
  { icon: 'language', color: Theme.colors.primary, label: 'Idioma', value: 'Español' },
];

const contentItems: SettingsItem[] = [
  { icon: 'download', color: Theme.colors.accentRed, label: 'Mapas Offline', subtitle: 'Disponibles: 2 paquetes' },
  { icon: 'flag', color: Theme.colors.primary, label: 'Reportar Ubicación', subtitle: 'Ayúdanos a mejorar' },
];

const infoItems: SettingsItem[] = [
  { icon: 'verified-user', color: Theme.colors.slate500, label: 'Privacidad' },
  { icon: 'info', color: Theme.colors.slate500, label: 'Sobre', value: 'v2.4.0' },
];

function SettingsGroup({ title, items }: { title: string; items: SettingsItem[] }) {
  return (
    <View style={groupStyles.container}>
      <Text style={groupStyles.title}>{title}</Text>
      <View style={groupStyles.list}>
        {items.map((item, index) => (
          <TouchableOpacity key={index} style={groupStyles.item} activeOpacity={0.7}>
            <View style={[groupStyles.iconWrapper, { backgroundColor: item.color + '15' }]}>
              <MaterialIcons name={item.icon as any} size={20} color={item.color} />
            </View>
            <View style={groupStyles.labelArea}>
              <Text style={groupStyles.label}>{item.label}</Text>
              {item.subtitle && (
                <Text style={groupStyles.subtitle}>{item.subtitle}</Text>
              )}
            </View>
            {item.value ? (
              <Text style={groupStyles.value}>{item.value}</Text>
            ) : (
              <MaterialIcons name="chevron-right" size={22} color={Theme.colors.slate400} />
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const groupStyles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  title: {
    fontSize: 13,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.slate400,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
    marginLeft: 4,
  },
  list: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f8fafc',
    gap: 12,
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelArea: {
    flex: 1,
  },
  label: {
    fontSize: 15,
    fontFamily: Theme.fonts.medium,
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 12,
    fontFamily: Theme.fonts.regular,
    color: Theme.colors.slate400,
    marginTop: 1,
  },
  value: {
    fontSize: 14,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.primary,
  },
});

export default function SettingsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={20} color={Theme.colors.primary} />
          <Text style={styles.backText}>Inicio</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Ajustes</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Profile Card */}
        <TouchableOpacity style={styles.profileCard} activeOpacity={0.8}>
          <View style={styles.avatarContainer}>
            <Image source={{ uri: mockUser.avatar }} style={styles.avatar} />
            <View style={styles.editBadge}>
              <MaterialIcons name="edit" size={12} color="#FFFFFF" />
            </View>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{mockUser.name}</Text>
            <Text style={styles.profileEmail}>{mockUser.email}</Text>
          </View>
          <MaterialIcons name="chevron-right" size={22} color={Theme.colors.slate400} />
        </TouchableOpacity>

        {/* Settings Groups */}
        <SettingsGroup title="Cuenta y Preferencias" items={accountItems} />
        <SettingsGroup title="Contenido y Mapas" items={contentItems} />
        <SettingsGroup title="Información" items={infoItems} />

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} activeOpacity={0.85}>
          <MaterialIcons name="logout" size={20} color={Theme.colors.accentRed} />
          <Text style={styles.logoutText}>Cerrar Sesión</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.bgLight,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    width: 60,
  },
  backText: {
    fontSize: 14,
    fontFamily: Theme.fonts.semiBold,
    color: Theme.colors.primary,
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: Theme.fonts.bold,
    color: '#0f172a',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  // Profile Card
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    gap: 14,
    ...Theme.shadows.md,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  editBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 17,
    fontFamily: Theme.fonts.bold,
    color: '#0f172a',
  },
  profileEmail: {
    fontSize: 13,
    fontFamily: Theme.fonts.regular,
    color: Theme.colors.slate500,
    marginTop: 2,
  },
  // Logout
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,59,48,0.08)',
    paddingVertical: 16,
    borderRadius: 16,
    marginTop: 8,
  },
  logoutText: {
    fontSize: 16,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.accentRed,
  },
});
