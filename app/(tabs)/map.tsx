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
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Theme } from '@/constants/theme';
import { CategoryChip } from '@/components/common/CategoryChip';
import { Images, mockAttractions } from '@/data/mock';

const { width, height } = Dimensions.get('window');

export default function MapScreen() {
  const insets = useSafeAreaInsets();
  const [activeCategory, setActiveCategory] = useState('Todos');

  const chipItems = ['Todos', 'Gastronomía', 'Naturaleza', 'Cultura'];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Top App Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.menuBtn}>
          <MaterialIcons name="menu" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Atlántico Geoguía</Text>
        <TouchableOpacity style={styles.accountBtn}>
          <MaterialIcons name="account-circle" size={28} color={Theme.colors.slate400} />
        </TouchableOpacity>
      </View>

      {/* Category chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsRow}
      >
        {chipItems.map((item) => (
          <CategoryChip
            key={item}
            label={item}
            active={activeCategory === item}
            color={Theme.colors.accentRed}
            onPress={() => setActiveCategory(item)}
          />
        ))}
      </ScrollView>

      {/* Map Area (Placeholder) */}
      <View style={styles.mapArea}>
        <Image source={{ uri: Images.mapSatellite }} style={styles.mapImage} />
        <View style={styles.mapOverlay}>
          <MaterialIcons name="map" size={64} color="rgba(255,255,255,0.3)" />
          <Text style={styles.mapPlaceholderText}>Mapa interactivo</Text>
          <Text style={styles.mapPlaceholderSub}>Se habilitará con la API key de Google Maps</Text>
        </View>

        {/* Mock POI markers */}
        <View style={[styles.marker, { top: '30%', left: '40%' }]}>
          <View style={[styles.markerIcon, { borderColor: Theme.colors.accentRed }]}>
            <MaterialIcons name="restaurant" size={16} color={Theme.colors.accentRed} />
          </View>
        </View>
        <View style={[styles.marker, { top: '45%', left: '60%' }]}>
          <View style={[styles.markerIcon, { borderColor: '#FF9500' }]}>
            <MaterialIcons name="theater-comedy" size={16} color="#FF9500" />
          </View>
        </View>
        <View style={[styles.marker, { top: '55%', left: '25%' }]}>
          <View style={[styles.markerIcon, { borderColor: '#22c55e' }]}>
            <MaterialIcons name="park" size={16} color="#22c55e" />
          </View>
        </View>

        {/* Pulsing user location */}
        <View style={[styles.userLocation, { top: '50%', left: '50%' }]}>
          <View style={styles.userPulse} />
          <View style={styles.userDot} />
        </View>

        {/* Floating search bar */}
        <View style={styles.floatingSearch}>
          <MaterialIcons name="search" size={20} color={Theme.colors.slate400} />
          <Text style={styles.floatingSearchText}>Buscar en el mapa...</Text>
        </View>

        {/* Zoom controls */}
        <View style={styles.zoomControls}>
          <TouchableOpacity style={styles.zoomBtn}>
            <MaterialIcons name="add" size={22} color="#0f172a" />
          </TouchableOpacity>
          <View style={styles.zoomDivider} />
          <TouchableOpacity style={styles.zoomBtn}>
            <MaterialIcons name="remove" size={22} color="#0f172a" />
          </TouchableOpacity>
        </View>

        {/* My Location button */}
        <TouchableOpacity style={styles.myLocationBtn}>
          <MaterialIcons name="my-location" size={22} color={Theme.colors.primary} />
        </TouchableOpacity>

        {/* Start Route FAB */}
        <TouchableOpacity style={styles.startRouteFab}>
          <MaterialIcons name="near-me" size={20} color="#FFFFFF" />
          <Text style={styles.startRouteText}>Iniciar Ruta</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Sheet */}
      <View style={styles.bottomSheet}>
        <View style={styles.sheetHandle} />
        <View style={styles.sheetContent}>
          <View style={styles.poiBadgeRow}>
            <View style={styles.nearestBadge}>
              <Text style={styles.nearestBadgeText}>Más cercano</Text>
            </View>
            <View style={styles.ratingPill}>
              <MaterialIcons name="star" size={14} color={Theme.colors.accentYellow} />
              <Text style={styles.ratingPillText}>4.7</Text>
            </View>
          </View>
          <View style={styles.poiRow}>
            <View style={styles.poiInfo}>
              <Text style={styles.poiName}>Muelle de Puerto Colombia</Text>
              <View style={styles.poiMeta}>
                <MaterialIcons name="straighten" size={14} color={Theme.colors.primary} />
                <Text style={styles.poiMetaText}>1.2 km</Text>
                <MaterialIcons name="schedule" size={14} color={Theme.colors.slate400} />
                <Text style={styles.poiMetaText}>15 min</Text>
              </View>
            </View>
            <Image source={{ uri: Images.muelle }} style={styles.poiImage} />
          </View>
          <View style={styles.sheetButtons}>
            <TouchableOpacity style={styles.goNowBtn}>
              <Text style={styles.goNowText}>Ir ahora</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.seeMoreBtn}>
              <Text style={styles.seeMoreText}>Ver más</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.bgLight,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 8,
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
  accountBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipsRow: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  // Map
  mapArea: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#e2e8f0',
  },
  mapImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    opacity: 0.4,
  },
  mapOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapPlaceholderText: {
    fontSize: 18,
    fontFamily: Theme.fonts.bold,
    color: 'rgba(0,0,0,0.3)',
    marginTop: 8,
  },
  mapPlaceholderSub: {
    fontSize: 12,
    fontFamily: Theme.fonts.regular,
    color: 'rgba(0,0,0,0.25)',
    marginTop: 4,
  },
  // Markers
  marker: {
    position: 'absolute',
    alignItems: 'center',
  },
  markerIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    ...Theme.shadows.md,
  },
  userLocation: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -12,
    marginTop: -12,
  },
  userPulse: {
    position: 'absolute',
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(53,158,255,0.2)',
  },
  userDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Theme.colors.primary,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  // Floating elements
  floatingSearch: {
    position: 'absolute',
    top: 12,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    height: 48,
    borderRadius: 16,
    paddingHorizontal: 16,
    gap: 8,
    ...Theme.shadows.md,
  },
  floatingSearchText: {
    fontSize: 14,
    fontFamily: Theme.fonts.medium,
    color: Theme.colors.slate400,
  },
  zoomControls: {
    position: 'absolute',
    right: 16,
    top: '35%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
    ...Theme.shadows.md,
  },
  zoomBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  zoomDivider: {
    height: 1,
    backgroundColor: '#f1f5f9',
  },
  myLocationBtn: {
    position: 'absolute',
    right: 16,
    bottom: 80,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    ...Theme.shadows.md,
  },
  startRouteFab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Theme.colors.accentRed,
    paddingHorizontal: 20,
    height: 52,
    borderRadius: 26,
    ...Theme.shadows.lg,
  },
  startRouteText: {
    fontSize: 14,
    fontFamily: Theme.fonts.bold,
    color: '#FFFFFF',
  },
  // Bottom Sheet
  bottomSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 16,
    paddingTop: 8,
    ...Theme.shadows.xl,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#e2e8f0',
    alignSelf: 'center',
    marginBottom: 12,
  },
  sheetContent: {},
  poiBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  nearestBadge: {
    backgroundColor: 'rgba(53,158,255,0.1)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 9999,
  },
  nearestBadgeText: {
    fontSize: 11,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.primary,
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingPillText: {
    fontSize: 12,
    fontFamily: Theme.fonts.bold,
    color: '#0f172a',
  },
  poiRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  poiInfo: {
    flex: 1,
  },
  poiName: {
    fontSize: 17,
    fontFamily: Theme.fonts.bold,
    color: '#0f172a',
    marginBottom: 4,
  },
  poiMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  poiMetaText: {
    fontSize: 13,
    fontFamily: Theme.fonts.medium,
    color: Theme.colors.slate500,
    marginRight: 8,
  },
  poiImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    resizeMode: 'cover',
  },
  sheetButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  goNowBtn: {
    flex: 1,
    height: 44,
    backgroundColor: Theme.colors.accentRed,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goNowText: {
    fontSize: 14,
    fontFamily: Theme.fonts.bold,
    color: '#FFFFFF',
  },
  seeMoreBtn: {
    flex: 1,
    height: 44,
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  seeMoreText: {
    fontSize: 14,
    fontFamily: Theme.fonts.bold,
    color: '#334155',
  },
});
