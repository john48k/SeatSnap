import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';
import { LocationCard } from '@/components/location-card';
import { useAppStore } from '@/store/useAppStore';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const locations = useAppStore((s) => s.locations);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLocations = useMemo(() => {
    if (!searchQuery.trim()) return locations;
    const q = searchQuery.toLowerCase();
    return locations.filter(
      (loc) =>
        loc.name.toLowerCase().includes(q) ||
        loc.type.toLowerCase().includes(q)
    );
  }, [locations, searchQuery]);

  // Responsive 2-column grid: use half the available width minus padding/gap
  const cardGap = 12;
  const horizontalPadding = 20;
  const numColumns = width > 600 ? 3 : 2;
  const cardWidth =
    (width - horizontalPadding * 2 - cardGap * (numColumns - 1)) / numColumns;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: Colors.background }}
      contentContainerStyle={{
        paddingTop: insets.top + 8,
        paddingBottom: 24,
        paddingHorizontal: horizontalPadding,
      }}
      showsVerticalScrollIndicator={false}
      keyboardDismissMode="on-drag"
    >
      {/* Header */}
      <View style={{ gap: 2, marginBottom: 20 }}>
        <View
          style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}
        >
          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              borderCurve: 'continuous',
              backgroundColor: Colors.primary,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="school" size={20} color={Colors.textInverse} />
          </View>
          <Text
            style={{
              fontFamily: Fonts.bold,
              fontSize: 24,
              color: Colors.text,
              letterSpacing: -0.5,
            }}
          >
            SeatSnap
          </Text>
        </View>
        <Text
          style={{
            fontFamily: Fonts.regular,
            fontSize: 14,
            color: Colors.textSecondary,
            marginLeft: 46,
            marginTop: -2,
          }}
        >
          Campus Seat Availability
        </Text>
      </View>

      {/* Search Bar */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: Colors.surfaceSecondary,
          borderRadius: 14,
          borderCurve: 'continuous',
          paddingHorizontal: 14,
          height: 48,
          gap: 10,
          marginBottom: 22,
        }}
      >
        <Ionicons name="search" size={20} color={Colors.textTertiary} />
        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search locations or study hubs"
          placeholderTextColor={Colors.textTertiary}
          style={{
            flex: 1,
            fontFamily: Fonts.regular,
            fontSize: 15,
            color: Colors.text,
            height: '100%',
          } as any}
        />
        {searchQuery.length > 0 && (
          <Ionicons
            name="close-circle"
            size={18}
            color={Colors.textTertiary}
            onPress={() => setSearchQuery('')}
          />
        )}
      </View>

      {/* Location Cards Grid */}
      {filteredLocations.length === 0 ? (
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 60,
            gap: 12,
          }}
        >
          <Ionicons name="search-outline" size={48} color={Colors.textTertiary} />
          <Text
            style={{
              fontFamily: Fonts.medium,
              fontSize: 16,
              color: Colors.textSecondary,
            }}
          >
            No locations found
          </Text>
          <Text
            style={{
              fontFamily: Fonts.regular,
              fontSize: 14,
              color: Colors.textTertiary,
              textAlign: 'center',
            }}
          >
            Try searching for a different location or study hub
          </Text>
        </View>
      ) : (
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: cardGap,
          }}
        >
          {filteredLocations.map((location) => (
            <View key={location.id} style={{ width: cardWidth }}>
              <LocationCard location={location} />
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}
