import { router } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import FlightMap from '@/components/flight-map';
import { T } from '@/components/ui';
import { isPast } from '@/lib/flights';
import { useFlights } from '@/lib/store';
import { C } from '@/lib/theme';

export default function Globe() {
  const insets = useSafeAreaInsets();
  const flights = useFlights();
  const routes = useMemo(
    () =>
      flights
        .filter((f) => f.departure.airport.lat != null && f.arrival.airport.lat != null)
        .map((f) => ({
          id: f.id,
          from: { latitude: f.departure.airport.lat!, longitude: f.departure.airport.lon!, code: f.departure.airport.iata },
          to: { latitude: f.arrival.airport.lat!, longitude: f.arrival.airport.lon!, code: f.arrival.airport.iata },
          highlight: !isPast(f),
        })),
    [flights]
  );
  const flown = routes.filter((r) => !r.highlight).length;

  return (
    <View style={st.wrap}>
      <FlightMap routes={routes} globe />
      <View style={[st.bar, { top: insets.top + 8 }]} pointerEvents="box-none">
        <Pressable accessibilityRole="button" accessibilityLabel="Close globe" onPress={() => router.back()} style={st.pill}>
          <T style={st.pillText}>Done</T>
        </Pressable>
        <View style={st.pill}>
          <T style={st.pillText}>
            {flown} flown · {routes.length - flown} upcoming
          </T>
        </View>
      </View>
    </View>
  );
}

const st = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: C.bg },
  bar: { position: 'absolute', left: 12, right: 12, flexDirection: 'row', justifyContent: 'space-between' },
  pill: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 18, backgroundColor: '#000b' },
  pillText: { fontWeight: '700', fontSize: 14 },
});
