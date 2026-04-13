import React, { useState } from 'react';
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
import { mockRoutes } from '@/data/mock';

export default function FavoritesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<'Rutas' | 'Lugares'>('Rutas');

  const favoriteRoutes = mockRoutes.slice(0, 2);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mis Favoritos</Text>
        <TouchableOpacity>
          <MaterialIcons name="more-horiz" size={24} color="#0f172a" />
        </TouchableOpacity>
      </View>

      {/* Segmented Control */}
      <View style={styles.segmentedControl}>
        {(['Rutas', 'Lugares'] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[
              styles.segment,
              activeTab === tab && styles.segmentActive,
            ]}
          >
            <Text
              style={[
                styles.segmentText,
                activeTab === tab && styles.segmentTextActive,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {activeTab === 'Rutas' ? (
          favoriteRoutes.map((route) => (
            <TouchableOpacity
              key={route.id}
              style={styles.card}
              activeOpacity={0.9}
              onPress={() => router.push(`/attraction/${route.id}`)}
            >
              {/* Image */}
              <View style={styles.cardImageContainer}>
                <Image source={{ uri: route.image }} style={styles.cardImage} />
                {/* Heart */}
                <TouchableOpacity style={styles.heartBtn}>
                  <MaterialIcons name="favorite" size={20} color={Theme.colors.accentRed} />
                </TouchableOpacity>
                {/* Category badge */}
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryBadgeText}>{route.category}</Text>
                </View>
              </View>

              {/* Info */}
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{route.title}</Text>
                <View style={styles.cardMeta}>
                  <MaterialIcons name="location-on" size={14} color={Theme.colors.slate400} />
                  <Text style={styles.cardMetaText}>{route.municipality}</Text>
                  <MaterialIcons name="star" size={14} color={Theme.colors.accentYellow} />
                  <Text style={styles.cardMetaText}>{route.rating}</Text>
                </View>
                <View style={styles.cardFooter}>
                  <View style={styles.cardStats}>
                    <MaterialIcons name="schedule" size={14} color={Theme.colors.slate400} />
                    <Text style={styles.cardStatText}>{route.duration}</Text>
                    <MaterialIcons name="straighten" size={14} color={Theme.colors.slate400} />
                    <Text style={styles.cardStatText}>{route.distance}</Text>
                  </View>
                  <TouchableOpacity style={styles.startBtn}>
                    <Text style={styles.startBtnText}>Empezar</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <MaterialIcons name="place" size={48} color={Theme.colors.slate300} />
            <Text style={styles.emptyText}>Aún no tienes lugares favoritos</Text>
            <Text style={styles.emptySubtext}>
              Toca el ❤️ en cualquier atracción para guardarla aquí
            </Text>
          </View>
        )}

        {/* Swipe hint */}
        {activeTab === 'Rutas' && (
          <Text style={styles.swipeHint}>
            Desliza hacia la izquierda para eliminar
          </Text>
        )}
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
  headerTitle: {
    fontSize: 20,
    fontFamily: Theme.fonts.bold,
    color: '#0f172a',
  },
  segmentedControl: {
    flexDirection: 'row',
    marginHorizontal: 16,
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  segment: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  segmentActive: {
    backgroundColor: '#FFFFFF',
    ...Theme.shadows.sm,
  },
  segmentText: {
    fontSize: 14,
    fontFamily: Theme.fonts.semiBold,
    color: Theme.colors.slate500,
  },
  segmentTextActive: {
    color: Theme.colors.primary,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  // Card
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    ...Theme.shadows.md,
  },
  cardImageContainer: {
    position: 'relative',
    height: 180,
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  heartBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    ...Theme.shadows.sm,
  },
  categoryBadge: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    backgroundColor: Theme.colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  categoryBadgeText: {
    fontSize: 11,
    fontFamily: Theme.fonts.bold,
    color: '#FFFFFF',
    textTransform: 'uppercase',
  },
  cardContent: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 17,
    fontFamily: Theme.fonts.bold,
    color: '#0f172a',
    marginBottom: 6,
  },
  cardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 12,
  },
  cardMetaText: {
    fontSize: 13,
    fontFamily: Theme.fonts.medium,
    color: Theme.colors.slate500,
    marginRight: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  cardStatText: {
    fontSize: 12,
    fontFamily: Theme.fonts.medium,
    color: Theme.colors.slate400,
    marginRight: 8,
  },
  startBtn: {
    backgroundColor: Theme.colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 9999,
  },
  startBtnText: {
    fontSize: 13,
    fontFamily: Theme.fonts.bold,
    color: '#FFFFFF',
  },
  // Empty state
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    gap: 8,
  },
  emptyText: {
    fontSize: 16,
    fontFamily: Theme.fonts.semiBold,
    color: Theme.colors.slate500,
  },
  emptySubtext: {
    fontSize: 13,
    fontFamily: Theme.fonts.regular,
    color: Theme.colors.slate400,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  swipeHint: {
    textAlign: 'center',
    fontSize: 12,
    fontFamily: Theme.fonts.medium,
    color: Theme.colors.slate400,
    marginTop: 8,
  },
});
