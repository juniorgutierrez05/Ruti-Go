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
import { CategoryChip } from '@/components/common/CategoryChip';
import { mockMunicipalities, mockRoutes } from '@/data/mock';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48 - 12) / 2;

export default function ExploreScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selectedMunicipio, setSelectedMunicipio] = useState('Usiacurí');
  const [activeFilter, setActiveFilter] = useState('Todos');

  const filters = ['Todos', 'Cerca de mí', 'Populares', 'Nuevas'];
  const selectedRoutes = mockRoutes.filter(
    (r) => r.municipality === selectedMunicipio || selectedMunicipio === 'Todos'
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Explorar Rutas</Text>
          <Text style={styles.headerSubtitle}>por Municipio</Text>
        </View>

        {/* Filter chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersRow}
        >
          {filters.map((f) => (
            <CategoryChip
              key={f}
              label={f}
              active={activeFilter === f}
              color={Theme.colors.accentYellow}
              onPress={() => setActiveFilter(f)}
            />
          ))}
        </ScrollView>

        {/* Municipality Grid */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Municipios del Atlántico</Text>
          <Text style={styles.sectionSubtitle}>Selecciona un municipio para ver sus rutas</Text>
        </View>

        <View style={styles.grid}>
          {mockMunicipalities.map((muni) => {
            const isSelected = selectedMunicipio === muni.name;
            return (
              <TouchableOpacity
                key={muni.id}
                activeOpacity={0.85}
                onPress={() => setSelectedMunicipio(muni.name)}
                style={[
                  styles.muniCard,
                  isSelected && styles.muniCardSelected,
                ]}
              >
                <Image source={{ uri: muni.image }} style={styles.muniImage} />
                <LinearGradient
                  colors={['transparent', 'rgba(0,0,0,0.7)']}
                  style={styles.muniGradient}
                />
                {isSelected && (
                  <View style={styles.selectedBadge}>
                    <Text style={styles.selectedBadgeText}>Seleccionado</Text>
                  </View>
                )}
                <View style={styles.muniContent}>
                  <Text style={styles.muniName}>{muni.name}</Text>
                  <Text style={styles.muniCount}>
                    <Text style={{ color: Theme.colors.accentYellow }}>{muni.routeCount}</Text> Rutas
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Selected municipality routes */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Rutas en {selectedMunicipio}</Text>
          <TouchableOpacity>
            <Text style={[styles.seeAllLink, { color: Theme.colors.accentYellow }]}>Ver mapa</Text>
          </TouchableOpacity>
        </View>

        {selectedRoutes.length > 0 ? (
          selectedRoutes.map((route) => (
            <TouchableOpacity
              key={route.id}
              style={styles.routeCard}
              activeOpacity={0.9}
              onPress={() => router.push(`/attraction/${route.id}`)}
            >
              <Image source={{ uri: route.image }} style={styles.routeImage} />
              <View style={styles.routeInfo}>
                <View style={styles.routeBadge}>
                  <Text style={styles.routeBadgeText}>{route.category}</Text>
                </View>
                <View style={styles.ratingRow}>
                  <MaterialIcons name="star" size={14} color={Theme.colors.accentYellow} />
                  <Text style={styles.ratingText}>{route.rating}</Text>
                </View>
                <Text style={styles.routeTitle}>{route.title}</Text>
                <Text style={styles.routeDesc} numberOfLines={2}>{route.description}</Text>
                <View style={styles.routeMeta}>
                  <MaterialIcons name="schedule" size={14} color={Theme.colors.slate400} />
                  <Text style={styles.routeMetaText}>{route.duration}</Text>
                </View>
                <TouchableOpacity style={styles.exploreBtn}>
                  <Text style={styles.exploreBtnText}>Explorar</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <MaterialIcons name="explore" size={48} color={Theme.colors.slate300} />
            <Text style={styles.emptyText}>No hay rutas disponibles en este municipio</Text>
          </View>
        )}
      </ScrollView>

      {/* Floating FAB */}
      <TouchableOpacity style={[styles.fab, { bottom: 24 + insets.bottom }]} activeOpacity={0.9}>
        <MaterialIcons name="map" size={20} color="#0f172a" />
        <Text style={styles.fabText}>Explorar en Mapa</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.bgLight,
  },
  scroll: {
    paddingBottom: 100,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: Theme.fonts.bold,
    color: '#0f172a',
  },
  headerSubtitle: {
    fontSize: 28,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.accentYellow,
  },
  filtersRow: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    marginBottom: 12,
    flexDirection: 'column',
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: Theme.fonts.bold,
    color: '#0f172a',
  },
  sectionSubtitle: {
    fontSize: 13,
    fontFamily: Theme.fonts.regular,
    color: Theme.colors.slate500,
    marginTop: 2,
  },
  seeAllLink: {
    fontSize: 14,
    fontFamily: Theme.fonts.semiBold,
  },
  // Grid
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 24,
  },
  muniCard: {
    width: CARD_WIDTH,
    aspectRatio: 4 / 5,
    borderRadius: 20,
    overflow: 'hidden',
  },
  muniCardSelected: {
    borderWidth: 2,
    borderColor: Theme.colors.accentYellow,
  },
  muniImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  muniGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  muniContent: {
    position: 'absolute',
    bottom: 16,
    left: 16,
  },
  muniName: {
    fontSize: 16,
    fontFamily: Theme.fonts.bold,
    color: '#FFFFFF',
  },
  muniCount: {
    fontSize: 13,
    fontFamily: Theme.fonts.medium,
    color: 'rgba(255,255,255,0.8)',
  },
  selectedBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: Theme.colors.accentYellow,
    borderRadius: 9999,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  selectedBadgeText: {
    fontSize: 10,
    fontFamily: Theme.fonts.bold,
    color: '#0f172a',
  },
  // Route cards
  routeCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    overflow: 'hidden',
    ...Theme.shadows.md,
  },
  routeImage: {
    width: 110,
    height: '100%',
    minHeight: 160,
    resizeMode: 'cover',
  },
  routeInfo: {
    flex: 1,
    padding: 12,
  },
  routeBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(250,198,56,0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 9999,
    marginBottom: 4,
  },
  routeBadgeText: {
    fontSize: 10,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.accentYellow,
    textTransform: 'uppercase',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginBottom: 4,
  },
  ratingText: {
    fontSize: 12,
    fontFamily: Theme.fonts.bold,
    color: '#0f172a',
  },
  routeTitle: {
    fontSize: 15,
    fontFamily: Theme.fonts.bold,
    color: '#0f172a',
    marginBottom: 4,
  },
  routeDesc: {
    fontSize: 12,
    fontFamily: Theme.fonts.regular,
    color: Theme.colors.slate500,
    lineHeight: 16,
    marginBottom: 8,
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
    color: Theme.colors.slate400,
  },
  exploreBtn: {
    alignSelf: 'flex-start',
    backgroundColor: Theme.colors.accentYellow,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 9999,
  },
  exploreBtnText: {
    fontSize: 12,
    fontFamily: Theme.fonts.bold,
    color: '#0f172a',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
    gap: 12,
  },
  emptyText: {
    fontSize: 14,
    fontFamily: Theme.fonts.medium,
    color: Theme.colors.slate400,
  },
  // FAB
  fab: {
    position: 'absolute',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Theme.colors.accentYellow,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 9999,
    shadowColor: Theme.colors.accentYellow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  fabText: {
    fontSize: 14,
    fontFamily: Theme.fonts.bold,
    color: '#0f172a',
  },
});
