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
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Theme } from '@/constants/theme';
import { SearchBar } from '@/components/common/SearchBar';
import { CategoryChip } from '@/components/common/CategoryChip';
import { RouteCard } from '@/components/common/RouteCard';
import { DrawerMenu } from '@/components/layout/DrawerMenu';
import { Images, categories, mockRoutes, mockUser } from '@/data/mock';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Cultural');

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Top App Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => setDrawerOpen(true)} style={styles.menuBtn}>
            <MaterialIcons name="menu" size={24} color="#0f172a" />
          </TouchableOpacity>
          <Text style={styles.topBarTitle}>Ruta Atlántico</Text>
          <TouchableOpacity style={styles.avatarBtn}>
            <MaterialIcons name="person" size={20} color={Theme.colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Hero Banner */}
        <View style={styles.heroContainer}>
          <Image source={{ uri: Images.muelle }} style={styles.heroImage} />
          <LinearGradient
            colors={['rgba(0,0,0,0)', 'rgba(15,25,35,0.9)']}
            locations={[0.4, 1]}
            style={styles.heroGradient}
          />
          <View style={styles.heroContent}>
            <View style={styles.heroBadge}>
              <Text style={styles.heroBadgeText}>DESTINO TROPICAL</Text>
            </View>
            <Text style={styles.heroTitle}>
              Explora la magia del{' '}
              <Text style={{ color: Theme.colors.primary }}>Atlántico</Text>
            </Text>
            <Text style={styles.heroSubtitle}>
              Descubre las rutas y destinos más fascinantes del Caribe colombiano
            </Text>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <SearchBar />
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesScroll}
        >
          {categories.map((cat) => (
            <CategoryChip
              key={cat.id}
              label={cat.name}
              icon={cat.icon}
              color={cat.color}
              active={activeCategory === cat.name}
              onPress={() => {
                setActiveCategory(cat.name);
                router.push(`/category/${cat.name.toLowerCase()}`);
              }}
            />
          ))}
        </ScrollView>

        {/* Recommended Routes */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Rutas Recomendadas</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllLink}>Ver todas</Text>
          </TouchableOpacity>
        </View>

        {mockRoutes.slice(0, 3).map((route) => (
          <RouteCard
            key={route.id}
            route={route}
            onPress={() => router.push(`/attraction/${route.id}`)}
          />
        ))}
      </ScrollView>

      {/* Drawer */}
      <DrawerMenu
        visible={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.bgLight,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  // Top Bar
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  menuBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    ...Theme.shadows.sm,
  },
  topBarTitle: {
    fontSize: 18,
    fontFamily: Theme.fonts.bold,
    color: '#0f172a',
  },
  avatarBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(53,158,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Theme.colors.primary,
  },
  // Hero
  heroContainer: {
    marginHorizontal: 16,
    borderRadius: 20,
    overflow: 'hidden',
    minHeight: 320,
    marginBottom: 16,
  },
  heroImage: {
    width: '100%',
    height: 320,
    resizeMode: 'cover',
  },
  heroGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  heroContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Theme.colors.accentRed,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
    marginBottom: 8,
  },
  heroBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontFamily: Theme.fonts.bold,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 26,
    fontFamily: Theme.fonts.bold,
    lineHeight: 32,
    marginBottom: 6,
  },
  heroSubtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontFamily: Theme.fonts.regular,
    lineHeight: 20,
  },
  // Search
  searchContainer: {
    paddingHorizontal: 16,
    marginBottom: 20,
    marginTop: -28,
    zIndex: 10,
  },
  // Categories
  categoriesScroll: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  // Sections
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: Theme.fonts.bold,
    color: '#0f172a',
  },
  seeAllLink: {
    fontSize: 14,
    fontFamily: Theme.fonts.semiBold,
    color: Theme.colors.primary,
  },
});
