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
import { mockAttractions, mockRestaurants, Images } from '@/data/mock';

const { width } = Dimensions.get('window');

export default function AttractionDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const [isFavorite, setIsFavorite] = useState(false);

  const attraction = mockAttractions.find((a) => a.id === id) || mockAttractions[0];
  const nearbyRestaurants = mockRestaurants.slice(0, 2);

  // Rating distribution mock
  const ratingBars = [
    { stars: 5, percent: 72 },
    { stars: 4, percent: 18 },
    { stars: 3, percent: 6 },
    { stars: 2, percent: 3 },
    { stars: 1, percent: 1 },
  ];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Hero Gallery */}
        <View style={styles.heroContainer}>
          <Image source={{ uri: attraction.image }} style={styles.heroImage} />
          <LinearGradient
            colors={['rgba(0,0,0,0.3)', 'transparent', 'rgba(18,32,23,0.95)']}
            locations={[0, 0.3, 1]}
            style={StyleSheet.absoluteFill}
          />

          {/* Top Nav */}
          <View style={[styles.topNav, { paddingTop: insets.top + 8 }]}>
            <TouchableOpacity onPress={() => router.back()} style={styles.navBtn}>
              <MaterialIcons name="arrow-back" size={22} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.navTitle}>Detalle del Atractivo</Text>
            <TouchableOpacity style={styles.navBtn}>
              <MaterialIcons name="share" size={22} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Photo counter */}
          <View style={styles.photoCounter}>
            <MaterialIcons name="photo-camera" size={14} color="#FFFFFF" />
            <Text style={styles.photoCounterText}>1/{attraction.photoCount}</Text>
          </View>

          {/* Pagination dots */}
          <View style={styles.paginationDots}>
            {[0, 1, 2, 3, 4].map((i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  i === 0 ? styles.dotActive : styles.dotInactive,
                ]}
              />
            ))}
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Title row */}
          <View style={styles.titleRow}>
            <View style={styles.titleArea}>
              <Text style={styles.attractionName}>{attraction.name}</Text>
              <View style={styles.locationRow}>
                <MaterialIcons name="location-on" size={16} color="#39E079" />
                <Text style={styles.locationText}>{attraction.location}</Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={() => setIsFavorite(!isFavorite)}
              style={styles.favBtn}
            >
              <MaterialIcons
                name={isFavorite ? 'favorite' : 'favorite-border'}
                size={22}
                color="#39E079"
              />
            </TouchableOpacity>
          </View>

          {/* Info chips */}
          <View style={styles.infoChips}>
            <View style={styles.infoChip}>
              <MaterialIcons name="schedule" size={16} color="rgba(255,255,255,0.7)" />
              <Text style={styles.infoChipText}>{attraction.openingHours}</Text>
            </View>
            <View style={styles.infoChip}>
              <MaterialIcons name="payments" size={16} color="rgba(255,255,255,0.7)" />
              <Text style={styles.infoChipText}>{attraction.entryFee}</Text>
            </View>
          </View>

          {/* Rating block */}
          <View style={styles.ratingBlock}>
            <View style={styles.ratingLeft}>
              <Text style={styles.ratingNumber}>{attraction.rating}</Text>
              <View style={styles.starsRow}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <MaterialIcons
                    key={star}
                    name="star"
                    size={16}
                    color={star <= Math.round(attraction.rating) ? '#39E079' : 'rgba(255,255,255,0.2)'}
                  />
                ))}
              </View>
              <Text style={styles.reviewCount}>
                {attraction.reviewCount.toLocaleString()} reseñas
              </Text>
            </View>
            <View style={styles.ratingBars}>
              {ratingBars.map((bar) => (
                <View key={bar.stars} style={styles.ratingBarRow}>
                  <Text style={styles.ratingBarLabel}>{bar.stars}</Text>
                  <View style={styles.ratingBarTrack}>
                    <View
                      style={[
                        styles.ratingBarFill,
                        { width: `${bar.percent}%` },
                      ]}
                    />
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* Description */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionTitle}>Descripción</Text>
            <Text style={styles.bodyText}>{attraction.description}</Text>
          </View>

          {/* History */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionTitle}>Historia</Text>
            <Text style={styles.bodyText}>{attraction.history}</Text>
          </View>

          {/* Action buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.primaryActionBtn}>
              <MaterialIcons name="add-circle" size={20} color="#FFFFFF" />
              <Text style={styles.primaryActionText}>A mi Ruta</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryActionBtn}>
              <MaterialIcons name="directions" size={20} color="#FFFFFF" />
              <Text style={styles.secondaryActionText}>Cómo llegar</Text>
            </TouchableOpacity>
          </View>

          {/* Nearby restaurants */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionTitle}>¿Qué comer cerca?</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.restaurantScroll}
          >
            {nearbyRestaurants.map((rest) => (
              <View key={rest.id} style={styles.restaurantCard}>
                <Image source={{ uri: rest.image }} style={styles.restaurantImage} />
                <View style={styles.restaurantInfo}>
                  <Text style={styles.restaurantName}>{rest.name}</Text>
                  <View style={styles.restaurantMeta}>
                    <MaterialIcons name="star" size={12} color="#39E079" />
                    <Text style={styles.restaurantRating}>{rest.rating}</Text>
                    <Text style={styles.restaurantDistance}>{rest.distance}</Text>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>

          {/* Map placeholder */}
          <View style={styles.mapSection}>
            <Text style={styles.sectionTitle}>Ubicación</Text>
            <View style={styles.mapPlaceholder}>
              <Image source={{ uri: Images.mapSatellite }} style={styles.mapImage} />
              <View style={styles.mapOverlay}>
                <MaterialIcons name="touch-app" size={32} color="rgba(255,255,255,0.6)" />
                <Text style={styles.mapOverlayText}>Toque para ver mapa dinámico</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Nav */}
      <View style={[styles.bottomNav, { paddingBottom: Math.max(insets.bottom, 8) }]}>
        {[
          { icon: 'explore', label: 'Explorar', active: true },
          { icon: 'route', label: 'Mi Ruta', active: false },
          { icon: 'confirmation-number', label: 'Tickets', active: false },
          { icon: 'person', label: 'Perfil', active: false },
        ].map((tab) => (
          <TouchableOpacity key={tab.label} style={styles.bottomTab}>
            <MaterialIcons
              name={tab.icon as any}
              size={22}
              color={tab.active ? '#39E079' : Theme.colors.slate400}
            />
            <Text
              style={[
                styles.bottomTabLabel,
                { color: tab.active ? '#39E079' : Theme.colors.slate400 },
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
    backgroundColor: '#122017',
  },
  scroll: {
    paddingBottom: 20,
  },
  // Hero
  heroContainer: {
    height: width * 1.1,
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
    alignItems: 'center',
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
  navTitle: {
    fontSize: 16,
    fontFamily: Theme.fonts.semiBold,
    color: '#FFFFFF',
  },
  photoCounter: {
    position: 'absolute',
    bottom: 48,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  photoCounterText: {
    fontSize: 12,
    fontFamily: Theme.fonts.semiBold,
    color: '#FFFFFF',
  },
  paginationDots: {
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    borderRadius: 4,
    height: 6,
  },
  dotActive: {
    width: 20,
    backgroundColor: '#39E079',
  },
  dotInactive: {
    width: 6,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  // Content
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  titleArea: {
    flex: 1,
  },
  attractionName: {
    fontSize: 26,
    fontFamily: Theme.fonts.bold,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    fontSize: 14,
    fontFamily: Theme.fonts.medium,
    color: '#39E079',
  },
  favBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(57,224,121,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  // Info chips
  infoChips: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  infoChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 9999,
  },
  infoChipText: {
    fontSize: 13,
    fontFamily: Theme.fonts.medium,
    color: 'rgba(255,255,255,0.7)',
  },
  // Rating
  ratingBlock: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    gap: 20,
  },
  ratingLeft: {
    alignItems: 'center',
  },
  ratingNumber: {
    fontSize: 40,
    fontFamily: Theme.fonts.bold,
    color: '#FFFFFF',
  },
  starsRow: {
    flexDirection: 'row',
    gap: 2,
    marginTop: 4,
  },
  reviewCount: {
    fontSize: 12,
    fontFamily: Theme.fonts.regular,
    color: 'rgba(255,255,255,0.5)',
    marginTop: 4,
  },
  ratingBars: {
    flex: 1,
    justifyContent: 'center',
    gap: 4,
  },
  ratingBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  ratingBarLabel: {
    fontSize: 11,
    fontFamily: Theme.fonts.medium,
    color: 'rgba(255,255,255,0.5)',
    width: 10,
    textAlign: 'right',
  },
  ratingBarTrack: {
    flex: 1,
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  ratingBarFill: {
    height: '100%',
    backgroundColor: '#39E079',
    borderRadius: 3,
  },
  // Sections
  sectionBlock: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: Theme.fonts.bold,
    color: '#FFFFFF',
    marginBottom: 8,
  },
  bodyText: {
    fontSize: 14,
    fontFamily: Theme.fonts.regular,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 22,
  },
  // Actions
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 28,
  },
  primaryActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 52,
    backgroundColor: '#39E079',
    borderRadius: 16,
  },
  primaryActionText: {
    fontSize: 15,
    fontFamily: Theme.fonts.bold,
    color: '#FFFFFF',
  },
  secondaryActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 52,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
  },
  secondaryActionText: {
    fontSize: 15,
    fontFamily: Theme.fonts.bold,
    color: '#FFFFFF',
  },
  // Restaurants
  restaurantScroll: {
    gap: 12,
    paddingBottom: 24,
  },
  restaurantCard: {
    width: 200,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 16,
    overflow: 'hidden',
  },
  restaurantImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  restaurantInfo: {
    padding: 12,
  },
  restaurantName: {
    fontSize: 14,
    fontFamily: Theme.fonts.bold,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  restaurantMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  restaurantRating: {
    fontSize: 12,
    fontFamily: Theme.fonts.bold,
    color: '#FFFFFF',
  },
  restaurantDistance: {
    fontSize: 12,
    fontFamily: Theme.fonts.regular,
    color: 'rgba(255,255,255,0.5)',
    marginLeft: 8,
  },
  // Map
  mapSection: {
    marginBottom: 16,
  },
  mapPlaceholder: {
    height: 180,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  mapImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    opacity: 0.3,
  },
  mapOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  mapOverlayText: {
    fontSize: 14,
    fontFamily: Theme.fonts.medium,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 8,
  },
  // Bottom nav
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#122017',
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
