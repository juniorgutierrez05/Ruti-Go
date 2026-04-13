import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Theme } from '@/constants/theme';
import { CategoryChip } from '@/components/common/CategoryChip';
import { Images, mockRoutes } from '@/data/mock';

const { width } = Dimensions.get('window');

// Category-specific themes
const categoryThemes: Record<string, { primary: string; secondary: string; bgDark: string; heroImage: string; title: string; subtitle: string; badges: string[] }> = {
  natural: {
    primary: '#2D6A4F',
    secondary: '#359EFF',
    bgDark: '#0a1f14',
    heroImage: Images.luruaco,
    title: 'Turismo Natural',
    subtitle: 'Descubre la biodiversidad del Atlántico',
    badges: ['Reserva Natural', 'Biodiverso'],
  },
  'gastronómico': {
    primary: '#FFB800',
    secondary: '#E63946',
    bgDark: '#1a1508',
    heroImage: Images.arepas,
    title: 'Gastronomía',
    subtitle: 'Sabores auténticos del Caribe colombiano',
    badges: ['Plato Insignia', 'Tradición'],
  },
  cultural: {
    primary: '#359EFF',
    secondary: '#FF3B30',
    bgDark: '#0d1a2a',
    heroImage: Images.castilloSalgar,
    title: 'Patrimonio Cultural',
    subtitle: 'Historia y tradiciones del Atlántico',
    badges: ['Patrimonio', 'Histórico'],
  },
  recreativo: {
    primary: '#FAC638',
    secondary: '#359EFF',
    bgDark: '#1a1508',
    heroImage: Images.muelle,
    title: 'Turismo Recreativo',
    subtitle: 'Diversión y aventura en el Caribe',
    badges: ['Aventura', 'Diversión'],
  },
};

type FilterItem = { label: string; icon?: string };

const naturalFilters: FilterItem[] = [
  { label: 'Todo' },
  { label: 'Senderismo', icon: 'hiking' },
  { label: 'Cuerpos de Agua', icon: 'water-drop' },
  { label: 'Miradores', icon: 'visibility' },
];

const gastroFilters: FilterItem[] = [
  { label: 'Todo' },
  { label: 'Mariscos', icon: 'set-meal' },
  { label: 'Tradicional', icon: 'restaurant' },
  { label: 'Postres', icon: 'cake' },
];

export default function CategoryScreen() {
  const router = useRouter();
  const { type } = useLocalSearchParams<{ type: string }>();
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState('Todo');

  const theme = categoryThemes[type || 'natural'] || categoryThemes.natural;
  const filters = type === 'gastronómico' ? gastroFilters : naturalFilters;
  const categoryRoutes = mockRoutes.filter(
    (r) => r.category.toLowerCase() === type?.toLowerCase()
  );
  const routesToShow = categoryRoutes.length > 0 ? categoryRoutes : mockRoutes.slice(0, 3);

  return (
    <View style={[styles.container, { backgroundColor: theme.bgDark }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Hero */}
        <View style={styles.heroContainer}>
          <Image source={{ uri: theme.heroImage }} style={styles.heroImage} />
          <LinearGradient
            colors={['rgba(0,0,0,0.2)', 'transparent', `${theme.bgDark}ee`]}
            locations={[0, 0.35, 1]}
            style={StyleSheet.absoluteFill}
          />

          {/* Top Nav */}
          <View style={[styles.topNav, { paddingTop: insets.top + 8 }]}>
            <TouchableOpacity onPress={() => router.back()} style={styles.navBtn}>
              <MaterialIcons name="arrow-back" size={22} color="#FFFFFF" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.navBtn}>
              <MaterialIcons name="share" size={22} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Hero badges */}
          <View style={styles.heroBottom}>
            <View style={styles.badgeRow}>
              {theme.badges.map((badge) => (
                <View key={badge} style={[styles.badge, { backgroundColor: theme.primary }]}>
                  <Text style={styles.badgeText}>{badge}</Text>
                </View>
              ))}
            </View>
            <Text style={styles.heroTitle}>{theme.title}</Text>
            <Text style={styles.heroSubtitle}>{theme.subtitle}</Text>
          </View>
        </View>

        {/* Filter chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
        >
          {filters.map((f) => (
            <CategoryChip
              key={f.label}
              label={f.label}
              icon={f.icon}
              active={activeFilter === f.label}
              color={theme.primary}
              onPress={() => setActiveFilter(f.label)}
            />
          ))}
        </ScrollView>

        {/* Eco-Routes / Content section */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <MaterialIcons
              name={type === 'gastronómico' ? 'restaurant-menu' : 'eco'}
              size={20}
              color={theme.primary}
            />
            <Text style={styles.sectionTitle}>
              {type === 'gastronómico' ? 'Sabores Sugeridos' : 'Eco-Rutas Sugeridas'}
            </Text>
          </View>
        </View>

        {/* Route cards */}
        {routesToShow.map((route, index) => (
          <TouchableOpacity
            key={route.id}
            style={styles.routeCard}
            activeOpacity={0.9}
            onPress={() => router.push(`/attraction/${route.id}`)}
          >
            <Image source={{ uri: route.image }} style={styles.routeImage} />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.8)']}
              style={styles.routeGradient}
            />

            {/* Top badge */}
            <View style={styles.routeTopBadge}>
              <View style={[styles.ecoBadge, { backgroundColor: theme.primary }]}>
                <MaterialIcons name="eco" size={12} color="#FFFFFF" />
                <Text style={styles.ecoBadgeText}>
                  {index === 0 ? 'Eco-Top' : index === 1 ? 'Wellness' : 'Rutas'}
                </Text>
              </View>
            </View>

            {/* Bottom info */}
            <View style={styles.routeBottom}>
              <Text style={styles.routeTitle}>{route.title}</Text>
              <View style={styles.routeMeta}>
                <MaterialIcons name="schedule" size={14} color="rgba(255,255,255,0.7)" />
                <Text style={styles.routeMetaText}>{route.duration}</Text>
                <MaterialIcons name="straighten" size={14} color="rgba(255,255,255,0.7)" />
                <Text style={styles.routeMetaText}>{route.distance}</Text>
              </View>
              <View style={styles.routeFooter}>
                <View style={styles.ratingPill}>
                  <MaterialIcons name="star" size={14} color={theme.primary} />
                  <Text style={styles.ratingPillText}>{route.rating}</Text>
                </View>
                <View style={[styles.difficultyBadge, {
                  backgroundColor:
                    route.difficulty === 'Baja' ? '#22c55e20' :
                    route.difficulty === 'Media' ? '#FF3B3020' : '#ef444420',
                }]}>
                  <Text style={[styles.difficultyText, {
                    color:
                      route.difficulty === 'Baja' ? '#22c55e' :
                      route.difficulty === 'Media' ? '#FF3B30' : '#ef4444',
                  }]}>
                    {route.difficulty}
                  </Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}

        {/* Responsible tourism banner */}
        <View style={[styles.banner, { backgroundColor: theme.primary + '15' }]}>
          <MaterialIcons name="volunteer-activism" size={24} color={theme.primary} />
          <View style={styles.bannerText}>
            <Text style={[styles.bannerTitle, { color: theme.primary }]}>
              Turista Responsable
            </Text>
            <Text style={styles.bannerDesc}>
              Ayuda a conservar los espacios naturales del Atlántico
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Tab Bar */}
      <View style={[styles.bottomNav, { paddingBottom: Math.max(insets.bottom, 8) }]}>
        {[
          { icon: 'home', label: 'Inicio', active: false },
          { icon: 'explore', label: 'Explorar', active: false },
          { icon: 'favorite', label: 'Favoritos', active: false },
          { icon: 'settings', label: 'Ajustes', active: false },
        ].map((tab, i) => (
          <TouchableOpacity key={tab.label} style={styles.bottomTab}>
            <MaterialIcons
              name={tab.icon as any}
              size={22}
              color={tab.active ? theme.primary : Theme.colors.slate400}
            />
            <Text
              style={[
                styles.bottomTabLabel,
                { color: tab.active ? theme.primary : Theme.colors.slate400 },
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    paddingBottom: 20,
  },
  // Hero
  heroContainer: {
    height: 380,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  topNav: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  navBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  badgeText: {
    fontSize: 11,
    fontFamily: Theme.fonts.bold,
    color: '#FFFFFF',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  heroTitle: {
    fontSize: 28,
    fontFamily: Theme.fonts.bold,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  heroSubtitle: {
    fontSize: 14,
    fontFamily: Theme.fonts.regular,
    color: 'rgba(255,255,255,0.7)',
  },
  // Chips
  chipRow: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  // Section
  sectionHeader: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: Theme.fonts.bold,
    color: '#FFFFFF',
  },
  // Route card
  routeCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 24,
    overflow: 'hidden',
    height: 220,
    position: 'relative',
  },
  routeImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  routeGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  routeTopBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
  },
  ecoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  ecoBadgeText: {
    fontSize: 11,
    fontFamily: Theme.fonts.bold,
    color: '#FFFFFF',
  },
  routeBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
  },
  routeTitle: {
    fontSize: 18,
    fontFamily: Theme.fonts.bold,
    color: '#FFFFFF',
    marginBottom: 6,
  },
  routeMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 8,
  },
  routeMetaText: {
    fontSize: 12,
    fontFamily: Theme.fonts.medium,
    color: 'rgba(255,255,255,0.7)',
    marginRight: 8,
  },
  routeFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 9999,
  },
  ratingPillText: {
    fontSize: 12,
    fontFamily: Theme.fonts.bold,
    color: '#FFFFFF',
  },
  difficultyBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 9999,
  },
  difficultyText: {
    fontSize: 11,
    fontFamily: Theme.fonts.bold,
  },
  // Banner
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 16,
    marginTop: 8,
  },
  bannerText: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 15,
    fontFamily: Theme.fonts.bold,
    marginBottom: 2,
  },
  bannerDesc: {
    fontSize: 13,
    fontFamily: Theme.fonts.regular,
    color: 'rgba(255,255,255,0.6)',
  },
  // Bottom nav
  bottomNav: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
    paddingTop: 8,
  },
  bottomTab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 4,
  },
  bottomTabLabel: {
    fontSize: 10,
    fontFamily: Theme.fonts.medium,
    marginTop: 2,
  },
});
