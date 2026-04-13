import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Theme } from '@/constants/theme';
import type { Route } from '@/data/mock';

interface RouteCardProps {
  route: Route;
  onPress?: () => void;
}

export function RouteCard({ route, onPress }: RouteCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={styles.card}
    >
      {/* Image */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: route.image }} style={styles.image} />
        {/* Rating badge */}
        <View style={styles.ratingBadge}>
          <MaterialIcons name="star" size={14} color={Theme.colors.accentYellow} />
          <Text style={styles.ratingText}>{route.rating}</Text>
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {route.title}
        </Text>

        {/* Metadata row */}
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <MaterialIcons name="schedule" size={14} color={Theme.colors.slate400} />
            <Text style={styles.metaText}>{route.duration}</Text>
          </View>
          <View style={styles.metaItem}>
            <MaterialIcons name="straighten" size={14} color={Theme.colors.slate400} />
            <Text style={styles.metaText}>{route.distance}</Text>
          </View>
          <View style={styles.metaItem}>
            <MaterialIcons name="location-on" size={14} color={Theme.colors.slate400} />
            <Text style={styles.metaText} numberOfLines={1}>
              {route.municipality}
            </Text>
          </View>
        </View>

        {/* Stop indicators */}
        <View style={styles.stopsRow}>
          {Array.from({ length: Math.min(route.stops, 5) }).map((_, i) => (
            <View key={i} style={[styles.stopDot, i > 0 && { marginLeft: -4 }]}>
              <View
                style={[
                  styles.stopDotInner,
                  { backgroundColor: i === 0 ? Theme.colors.primary : Theme.colors.accentYellow },
                ]}
              />
            </View>
          ))}
          <Text style={styles.stopsText}>{route.stops} paradas</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    ...Theme.shadows.md,
  },
  imageContainer: {
    position: 'relative',
    height: 176,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  ratingBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 9999,
    gap: 2,
  },
  ratingText: {
    fontSize: 13,
    fontFamily: Theme.fonts.bold,
    color: '#0f172a',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 17,
    fontFamily: Theme.fonts.bold,
    color: '#0f172a',
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  metaText: {
    fontSize: 12,
    fontFamily: Theme.fonts.medium,
    color: Theme.colors.slate400,
  },
  stopsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stopDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stopDotInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  stopsText: {
    fontSize: 11,
    fontFamily: Theme.fonts.medium,
    color: Theme.colors.slate400,
    marginLeft: 8,
  },
});
